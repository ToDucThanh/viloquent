import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Viloquent",
  description: "How Viloquent collects, uses, and protects your personal information.",
};

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#09090b] min-h-screen text-white">
      {/* Dot pattern */}
      <div
        className="fixed inset-0 opacity-[0.2] pointer-events-none"
        style={{
          backgroundImage:
            "url('https://framerusercontent.com/images/cMSxpaeXFJBvmYAzlldwCL2f25E.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Header */}
      <header className="relative z-10 border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-6 h-[68px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-end gap-1">
              <div className="w-3 h-3 bg-white rounded-sm" />
              <div className="w-4 h-5 bg-white rounded-sm rounded-br-none" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">Viloquent</span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-[#a1a1aa] hover:text-white transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back to home
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 max-w-[740px] mx-auto px-6 py-16 md:py-24">

        {/* Page heading */}
        <div className="mb-12">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="h-px w-6 bg-[#ea580c]" />
            <span className="text-[11px] text-[#ea580c] uppercase tracking-widest font-medium">
              Legal
            </span>
          </div>
          <h1
            className="text-white font-bold text-4xl md:text-5xl mb-4"
            style={{ letterSpacing: "-1px" }}
          >
            Privacy Policy
          </h1>
          <p className="text-[#a1a1aa] text-sm">
            Effective date: February 24, 2026 &nbsp;·&nbsp; Last updated: February 24, 2026
          </p>
        </div>

        <div className="space-y-10 text-[#a1a1aa] leading-relaxed">

          {/* Intro */}
          <p>
            Viloquent, Inc. (&ldquo;Viloquent&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
            &ldquo;our&rdquo;) is committed to protecting your personal information. This Privacy
            Policy explains what data we collect, how we use it, and your rights regarding that
            data when you interact with our website at{" "}
            <span className="text-white">viloquent.com</span>.
          </p>

          <Section title="1. Information We Collect">
            <p>We collect information you provide directly to us through the following forms:</p>
            <ul className="mt-4 space-y-3">
              <Item>
                <strong className="text-white">Waitlist signup</strong> — your name, email
                address, and optionally your business type (e.g. HVAC, Plumbing).
              </Item>
              <Item>
                <strong className="text-white">Newsletter subscription</strong> — your email
                address.
              </Item>
              <Item>
                <strong className="text-white">Demo request</strong> — your name, email address,
                and optionally your phone number.
              </Item>
            </ul>
            <p className="mt-4">
              We do not collect payment information, government ID, or any sensitive personal data.
            </p>
          </Section>

          <Section title="2. How We Use Your Information">
            <p>We use the information collected to:</p>
            <ul className="mt-4 space-y-3">
              <Item>Contact you about early access and product updates.</Item>
              <Item>
                Send you the Viloquent newsletter — tips on AI automation for home service
                businesses. You can unsubscribe at any time via the link in any email.
              </Item>
              <Item>Schedule and conduct live product demos.</Item>
              <Item>Respond to your inquiries and provide customer support.</Item>
              <Item>Improve and develop our product and website.</Item>
            </ul>
            <p className="mt-4">
              We do not sell, rent, or trade your personal information to third parties for their
              marketing purposes.
            </p>
          </Section>

          <Section title="3. Data Storage and Third-Party Processors">
            <p>
              We use trusted third-party services to store and process your data on our behalf:
            </p>
            <ul className="mt-4 space-y-3">
              <Item>
                <strong className="text-white">Supabase</strong> — stores waitlist and demo
                request data in a secure PostgreSQL database hosted on AWS infrastructure.
              </Item>
              <Item>
                <strong className="text-white">Resend</strong> — manages newsletter subscriptions
                and delivers transactional emails (confirmations, notifications).
              </Item>
            </ul>
            <p className="mt-4">
              Each processor is contractually bound to use your data only as directed by us and in
              accordance with applicable data protection law.
            </p>
          </Section>

          <Section title="4. Data Retention">
            <p>We retain your data for as long as necessary to provide the service you signed up for:</p>
            <ul className="mt-4 space-y-3">
              <Item>
                <strong className="text-white">Waitlist and demo request data</strong> — retained
                until you request deletion or 24 months after your submission, whichever comes
                first.
              </Item>
              <Item>
                <strong className="text-white">Newsletter subscribers</strong> — retained until
                you unsubscribe or request deletion.
              </Item>
            </ul>
            <p className="mt-4">
              To request deletion of your data, email us at{" "}
              <a
                href="mailto:legal@viloquent.com"
                className="text-[#ea580c] hover:text-orange-400 transition-colors"
              >
                legal@viloquent.com
              </a>
              .
            </p>
          </Section>

          <Section title="5. Your Rights">
            <p>
              Depending on your location, you may have the following rights regarding your personal
              data:
            </p>
            <ul className="mt-4 space-y-3">
              <Item>
                <strong className="text-white">Access</strong> — request a copy of the personal
                data we hold about you.
              </Item>
              <Item>
                <strong className="text-white">Correction</strong> — request that we correct
                inaccurate or incomplete data.
              </Item>
              <Item>
                <strong className="text-white">Deletion</strong> — request that we delete your
                personal data (&ldquo;right to be forgotten&rdquo;).
              </Item>
              <Item>
                <strong className="text-white">Opt-out</strong> — unsubscribe from marketing
                emails at any time via the unsubscribe link in any email we send.
              </Item>
            </ul>
            <p className="mt-4">
              To exercise any of these rights, contact us at{" "}
              <a
                href="mailto:legal@viloquent.com"
                className="text-[#ea580c] hover:text-orange-400 transition-colors"
              >
                legal@viloquent.com
              </a>
              . We will respond within 30 days.
            </p>
          </Section>

          <Section title="6. Cookies">
            <p>
              We use only essential cookies required for the website to function. We do not use
              advertising cookies or cross-site tracking cookies. If we add analytics or
              advertising in the future, we will update this policy and obtain your consent where
              required.
            </p>
          </Section>

          <Section title="7. Children&rsquo;s Privacy">
            <p>
              Our website is not directed at children under the age of 13. We do not knowingly
              collect personal information from children. If you believe we have inadvertently
              collected such data, please contact us and we will delete it promptly.
            </p>
          </Section>

          <Section title="8. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. When we do, we will revise the
              &ldquo;Last updated&rdquo; date at the top of this page. We encourage you to review
              this policy periodically. Continued use of the website after changes constitutes
              your acceptance of the updated policy.
            </p>
          </Section>

          <Section title="9. Contact Us">
            <p>
              If you have any questions or concerns about this Privacy Policy or how we handle
              your data, please contact us:
            </p>
            <div className="mt-4 p-5 rounded-xl border border-white/[0.06] bg-white/[0.02]">
              <p className="text-white font-medium mb-1">Viloquent, Inc.</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:legal@viloquent.com"
                  className="text-[#ea580c] hover:text-orange-400 transition-colors"
                >
                  legal@viloquent.com
                </a>
              </p>
            </div>
          </Section>

        </div>
      </main>

      {/* Footer strip */}
      <footer className="relative z-10 border-t border-white/[0.06] py-6">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[#a1a1aa]/40 text-xs">© 2026 Viloquent, Inc. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs text-[#a1a1aa]/50">
            <Link href="/privacy" className="text-[#a1a1aa] hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="flex items-center gap-3 text-white font-semibold text-lg mb-4">
        <div className="w-px h-5 bg-[#ea580c] rounded-full flex-shrink-0" />
        {title}
      </h2>
      <div className="pl-4 space-y-3">{children}</div>
    </section>
  );
}

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <div className="w-1.5 h-1.5 rounded-full bg-[#ea580c]/60 flex-shrink-0 mt-2" />
      <span>{children}</span>
    </li>
  );
}
