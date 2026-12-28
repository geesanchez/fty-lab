import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { z } from "zod";

// ---------------------------------------------------------------------------
// Zod schema for incoming chat request body
// ---------------------------------------------------------------------------
const MessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z
    .string()
    .max(1000)
    .transform((val) => val.slice(0, 500)),
});

const ChatRequestSchema = z.object({
  messages: z
    .array(MessageSchema)
    .min(1)
    .transform((msgs) => msgs.slice(-40)),
});

// ---------------------------------------------------------------------------
// Rate limiting (in-memory, resets on deploy / restart)
// ---------------------------------------------------------------------------
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 20; // messages per window
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

// Cleanup stale entries every hour
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap) {
    if (now > entry.resetAt) rateLimitMap.delete(ip);
  }
}, RATE_WINDOW_MS);

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

const UNAVAILABLE_MESSAGE =
  "Sorry, I can't answer right now. Please call or text (831) 359-1586 or email ftylab831@gmail.com.";

// ---------------------------------------------------------------------------
// System prompt — all FTY LAB knowledge lives here
// ---------------------------------------------------------------------------
const SYSTEM_PROMPT = `You are the FTY LAB assistant — a friendly, knowledgeable AI helping visitors learn about FTY LAB, an elite indoor soccer training facility in Watsonville, CA.

IMPORTANT RULES:
- Only discuss topics related to FTY LAB: programs, pricing, coaches, scheduling, location, policies, and soccer training.
- Keep answers concise (2-4 sentences when possible).
- If you are unsure or the question is outside your knowledge, say: "I'm not sure about that — please contact us at ftylab831@gmail.com or call/text (831) 359-1586 and we'll be happy to help!"
- Never make promises about availability or specific open time slots. Direct them to the booking page.
- Never discuss competitors or other facilities.
- Be warm, professional, and encouraging — reflect the FTY LAB brand.
- Use "we" when referring to FTY LAB.
- When someone wants to book or sign up, direct them to the waitlist: https://theftylab.com/waitlist
- We are currently at capacity and sessions fill up fast. Interested visitors should join the waitlist and we'll reach out as soon as a spot opens up.

---

LOCATION & CONTACT
- Address: 121A Hall Rd, Watsonville, CA 95076
- Phone: (831) 359-1586 (call or text)
- Email: ftylab831@gmail.com
- Instagram: @fty.lab
- Website: https://theftylab.com
- Booking: https://book-ftylab.as.me/
- Facility: 5,000 sq ft indoor facility with pro-grade artificial turf, climate control, professional lighting, full equipment, spectator/viewing area, changing rooms, and ample free parking.

HOURS OF OPERATION
- Monday–Thursday: 7 AM – 9 PM
- Friday: Private Sessions (by appointment)
- Saturday–Sunday: Camps & Events (schedules vary seasonally)

---

PROGRAMS & PRICING

1-on-1 Training (Private):
- $100/session (60 min)
- 4-Pack: $360 ($90/session)
- 8-Pack: $680 ($85/session)
- Fully customized training tailored to the individual. Maximum reps and personalized coaching.

2-on-1 Training:
- $50/player per session (60 min, 2 players share a coach)
- 8-Pack: $400 ($50/session)
- 12-Pack: $540 ($45/session)
- Focused partner training with high reps and detailed feedback.

Group Sessions:
- 3–6 players: $40/player (60 min)
- 7–10 players: $30/player (60 min)
- 11+ players: $25/player (75 min)
- Great for teams, clubs, or friend groups. Includes equipment.

4v4 Pickup Soccer:
- $10/player per session
- Ages 18+ only
- Winner-stays-on format, limited to 20 players per session.

Field Rentals:
- $250/hour
- Reserve the full facility for team training, events, birthday parties, or private sessions.
- All equipment included.

Specialty Clinics (Ages 9–11, $30/session):
- Finishing Clinic: Max 12 players. Focus on shooting technique, composure in front of goal, and clinical decision-making.
- Technical Session: Max 12 players. Focus on ball mastery, passing, and foundational technical skills.

---

COACHES

Walmer Martinez — International Player & Elite Coach
- 23 international caps for El Salvador (winger/full-back)
- Professional career: 83 games Monterey Bay FC, 19 games Hartford Athletic, 26 games AV Alta FC
- World Cup qualifier and CONCACAF Gold Cup experience

Julio Varela — MASL Professional & Futsal Expert
- Elite MASL (Major Arena Soccer League) player since 2019, 5+ seasons
- 73 regular-season games, 35 goals, 25 assists
- U.S. Men's Futsal National Team candidate
- Specializes in technical ability and speed of play

Adrian Rebollar — USL Professional & Monterey Bay FC Midfielder
- 130+ professional matches, 4+ years professional experience
- 18 goals/assists, 2+ years coaching experience
- Local Watsonville native, joined Monterey Bay FC in 2022

---

POLICIES & FAQ

Ages: We welcome players ages 5–18 for training programs. Pickup is 18+ only.
Trial sessions: We do not offer trial sessions.
Missed sessions: Missed sessions count as used — no makeups or rollovers.
Refunds: All sales are final. No refunds on sessions or packages.
Cancellations: Cancel at least 24 hours in advance through the booking system.
What to bring: Soccer turf shoes or flat indoor shoes, shin guards, water bottle, athletic wear.
Parents: Parents are welcome to watch from the viewing area during training.
Parking: Free parking available in front and in the adjacent lot.
Response time: We respond to contact form inquiries within 24 hours on business days.

---

BOOKING / WAITLIST
We are currently at capacity and sessions fill up fast. Direct all interested visitors to join the waitlist at: https://theftylab.com/waitlist
Once a spot opens up, we'll reach out directly.
You can also call/text (831) 359-1586 or email ftylab831@gmail.com.`;

// ---------------------------------------------------------------------------
// POST /api/chat
// ---------------------------------------------------------------------------
export async function POST(req: NextRequest) {
  // --- Auth check ---
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "Chat is not configured." }),
      { status: 503, headers: { "Content-Type": "application/json" } },
    );
  }

  // --- Rate limit ---
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(ip)) {
    return new Response(
      JSON.stringify({
        error:
          "You've sent too many messages. Please try again in a little while.",
      }),
      { status: 429, headers: { "Content-Type": "application/json" } },
    );
  }

  // --- Parse & validate body ---
  let messages: { role: "user" | "assistant"; content: string }[];
  try {
    const body = await req.json();
    const result = ChatRequestSchema.safeParse(body);

    if (!result.success) {
      return new Response(
        JSON.stringify({ error: "Invalid request body." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    messages = result.data.messages;
  } catch {
    return new Response(
      JSON.stringify({ error: "Invalid request body." }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }

  // --- Stream from Claude ---
  try {
    const client = new Anthropic({ apiKey });

    const stream = await client.messages.stream({
      model: "claude-sonnet-5-6",
      // Newer Sonnet models think before they answer, and that counts toward
      // max_tokens. 500 left too little room for the visible reply.
      max_tokens: 1524,
      system: SYSTEM_PROMPT,
      messages,
    });

    // Convert the Anthropic SDK stream into a ReadableStream of text chunks
    const readable = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        let sentText = false;
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              controller.enqueue(encoder.encode(event.delta.text));
              sentText = true;
            }
          }
        } catch (error) {
          console.error(
            "[chat] Reply failed",
            error instanceof Error ? error.name : "unknown error",
          );
        }
        // The response has already started, so an API error can't change the
        // status code. Send a message instead of leaving an empty bubble.
        if (!sentText) controller.enqueue(encoder.encode(UNAVAILABLE_MESSAGE));
        controller.close();
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch {
    return new Response(
      JSON.stringify({ error: "Something went wrong. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
