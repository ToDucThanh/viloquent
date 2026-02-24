import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Viloquent",
  description: "The terms and conditions governing your use of Viloquent.",
};

export default function TermsOfService() {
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
            Terms of Service
          </h1>
          <p className="text-[#a1a1aa] text-sm">
            Effective date: February 24, 2026 &nbsp;·&nbsp; Last updated: February 24, 2026
          </p>
        </div>

        <div className="space-y-10 text-[#a1a1aa] leading-relaxed">

          {/* Intro */}
          <p>
            Please read these Terms of Service (&ldquo;Terms&rdquo;) carefully before using the
            Viloquent website or signing up for any Viloquent services. By accessing our website
            or submitting any form, you agree to be bound by these Terms. If you do not agree,
            please do not use our website.
          </p>

          <Section title="1. Acceptance of Terms">
            <p>
              These Terms constitute a legally binding agreement between you and Viloquent, Inc.
              (&ldquo;Viloquent&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;). By using our website or submitting your information through any
              form, you confirm that you are at least 18 years old and have the authority to enter
              into this agreement.
            </p>
          </Section>

          <Section title="2. Description of Service">
            <p>
              Viloquent is developing an AI-powered phone agent platform for home service
              businesses. Our website is currently in a pre-launch phase. By joining our waitlist,
              subscribing to our newsletter, or requesting a demo, you are expressing interest in
              our forthcoming product — not purchasing or using any live service.
            </p>
            <p className="mt-3">
              We reserve the right to modify, suspend, or discontinue any aspect of the service
              at any time without notice or liability.
            </p>
          </Section>

          <Section title="3. Acceptable Use">
            <p>You agree not to use our website to:</p>
            <ul className="mt-4 space-y-3">
              <Item>Submit false, misleading, or fraudulent information.</Item>
              <Item>
                Attempt to gain unauthorized access to our systems or data.
              </Item>
              <Item>
                Transmit spam, malware, or any content that is unlawful, harmful, or
                offensive.
              </Item>
              <Item>
                Scrape, crawl, or harvest data from our website without prior written
                consent.
              </Item>
              <Item>
                Impersonate any person or entity or misrepresent your affiliation with any
                person or entity.
              </Item>
            </ul>
          </Section>

          <Section title="4. Intellectual Property">
            <p>
              All content on this website — including text, graphics, logos, design, code, and
              copy — is the exclusive property of Viloquent, Inc. or its licensors and is
              protected by applicable intellectual property laws.
            </p>
            <p className="mt-3">
              Nothing in these Terms grants you any right, title, or interest in our intellectual
              property. You may not reproduce, distribute, modify, or create derivative works
              without our prior written consent.
            </p>
          </Section>

          <Section title="5. Disclaimer of Warranties">
            <p>
              The website and all content are provided on an{" "}
              <strong className="text-white">&ldquo;as is&rdquo;</strong> and{" "}
              <strong className="text-white">&ldquo;as available&rdquo;</strong> basis without
              warranties of any kind, either express or implied.
            </p>
            <p className="mt-3">
              We do not warrant that the website will be uninterrupted, error-free, or free of
              viruses or other harmful components. We make no guarantees about the accuracy,
              completeness, or usefulness of any information on the site.
            </p>
          </Section>

          <Section title="6. Limitation of Liability">
            <p>
              To the fullest extent permitted by law, Viloquent, Inc. and its officers, directors,
              employees, and agents shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages — including loss of profits, data, or goodwill —
              arising from your use of or inability to use the website or service.
            </p>
            <p className="mt-3">
              Our total liability to you for any claims arising under these Terms shall not exceed
              $100 USD.
            </p>
          </Section>

          <Section title="7. Indemnification">
            <p>
              You agree to indemnify and hold harmless Viloquent, Inc. and its affiliates from any
              claims, losses, liabilities, damages, costs, and expenses (including reasonable
              legal fees) arising out of your use of the website, violation of these Terms, or
              infringement of any third-party rights.
            </p>
          </Section>

          <Section title="8. Governing Law">
            <p>
              These Terms are governed by and construed in accordance with the laws of the State
              of Delaware, USA, without regard to its conflict of law provisions. Any disputes
              arising under these Terms shall be subject to the exclusive jurisdiction of the
              courts located in Delaware.
            </p>
          </Section>

          <Section title="9. Changes to These Terms">
            <p>
              We reserve the right to update these Terms at any time. When we do, we will revise
              the &ldquo;Last updated&rdquo; date at the top of this page. Your continued use of
              the website after any changes constitutes your acceptance of the updated Terms. We
              encourage you to review these Terms periodically.
            </p>
          </Section>

          <Section title="10. Contact Us">
            <p>If you have any questions about these Terms, please contact us:</p>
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
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[#a1a1aa] hover:text-white transition-colors">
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
