import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | FTY LAB - Soccer Training Watsonville, CA",
  description: "FTY LAB privacy policy. Learn how we collect, use, and protect your personal information when you use our website or book soccer training sessions in Watsonville, CA.",
  openGraph: {
    title: "Privacy Policy - FTY LAB",
    description: "Learn how FTY LAB collects, uses, and protects your personal information.",
    url: "https://theftylab.com/privacy",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - Elite Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy - FTY LAB",
    description: "Learn how FTY LAB collects, uses, and protects your personal information.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-3xl">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: February 2026</p>

      <div className="space-y-8 text-gray-600">
        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Information We Collect</h2>
          <p>When you use our website or book a session, we may collect:</p>
          <ul className="list-disc ml-6 mt-2 space-y-1">
            <li>Name, email address, and phone number (via our contact form)</li>
            <li>Player age and inquiry details you provide</li>
            <li>Booking and payment information (processed by Acuity Scheduling)</li>
            <li>Email address (if you subscribe to our newsletter via Substack)</li>
            <li>Usage data collected by Google Analytics (anonymized)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">How We Use Your Information</h2>
          <ul className="list-disc ml-6 space-y-1">
            <li>To respond to your inquiries and provide customer support</li>
            <li>To process bookings and manage training sessions</li>
            <li>To send newsletter updates (only if you subscribe)</li>
            <li>To improve our website and services</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Third-Party Services</h2>
          <p>We use the following third-party services that may collect data:</p>
          <ul className="list-disc ml-6 mt-2 space-y-1">
            <li><strong>Acuity Scheduling</strong> — for booking and payment processing</li>
            <li><strong>Formspree</strong> — for contact form submissions</li>
            <li><strong>Google Analytics</strong> — for anonymous website usage data</li>
            <li><strong>Substack</strong> — for newsletter subscriptions</li>
          </ul>
          <p className="mt-2">Each service has its own privacy policy governing how they handle your data.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Data Sharing</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We only share information as necessary to provide our services through the platforms listed above.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Cookies</h2>
          <p>Our website uses cookies for analytics purposes (Google Analytics). You can disable cookies through your browser settings.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-black mb-2">Contact</h2>
          <p>
            If you have questions about this privacy policy, contact us at{' '}
            <a href="mailto:ftylab831@gmail.com" className="text-brand-gold-accessible hover:underline">ftylab831@gmail.com</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
