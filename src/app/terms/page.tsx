import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | FTY LAB - Soccer Training Watsonville, CA",
  description: "FTY LAB terms of service. Review our booking, cancellation, facility rules, and liability policies for soccer training sessions in Watsonville, CA.",
  openGraph: {
    title: "Terms of Service - FTY LAB",
    description: "Review FTY LAB's booking, cancellation, and facility policies for soccer training sessions.",
    url: "https://theftylab.com/terms",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - Elite Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service - FTY LAB",
    description: "Review FTY LAB's booking, cancellation, and facility policies for soccer training sessions.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-3xl">
      <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: February 2026</p>

      <div className="space-y-8 text-gray-600">
        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Booking & Payment</h2>
          <ul className="list-disc ml-6 space-y-1">
            <li>All sessions must be booked in advance through our scheduling system.</li>
            <li>Payment is due at the time of booking.</li>
            <li>Package sessions must be used by the original purchaser and are non-transferable.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Cancellations & Refunds</h2>
          <ul className="list-disc ml-6 space-y-1">
            <li>All purchases are final. We do not offer refunds.</li>
            <li>Missed sessions are counted as used regardless of attendance.</li>
            <li>If you need to reschedule, please contact us at least 24 hours in advance.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Facility Rules</h2>
          <ul className="list-disc ml-6 space-y-1">
            <li>Players must wear appropriate soccer turf/flat shoes — no cleats allowed indoors.</li>
            <li>Shin guards are required for all training sessions.</li>
            <li>Players must bring their own water bottle.</li>
            <li>Parents/guardians must remain on-site for players under 16.</li>
            <li>Follow all posted facility rules and staff instructions.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Assumption of Risk</h2>
          <p>
            Soccer is a physical sport and participation involves inherent risks of injury. By booking a session or entering our facility, you acknowledge and accept these risks. FTY LAB is not liable for injuries sustained during training or on the premises.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Field Rentals</h2>
          <ul className="list-disc ml-6 space-y-1">
            <li>Renters are responsible for their group and must ensure all participants follow facility rules.</li>
            <li>Any damage to the facility or equipment will be charged to the renter.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Changes to Terms</h2>
          <p>We reserve the right to update these terms at any time. Continued use of our services constitutes acceptance of any changes.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Contact</h2>
          <p>
            Questions about these terms? Contact us at{' '}
            <a href="mailto:ftylab831@gmail.com" className="text-brand-gold-accessible hover:underline">ftylab831@gmail.com</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
