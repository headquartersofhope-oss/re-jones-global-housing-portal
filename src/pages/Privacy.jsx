export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <h1 className="font-heading font-bold text-3xl text-foreground mb-2">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground mb-10">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-foreground mb-3">Overview</h2>
        <p className="text-sm text-foreground leading-relaxed">
          RE Jones Global LLC and its subsidiaries (&ldquo;RE Jones Global&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) are committed to protecting your privacy. This Privacy Policy describes how we collect, use, and share information about you when you use our websites and services.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-foreground mb-3">Information We Collect</h2>
        <p className="text-sm text-foreground leading-relaxed mb-3">We may collect the following categories of information:</p>
        <ul className="space-y-2 text-sm text-foreground leading-relaxed">
          <li className="pl-4 border-l-2 border-accent"><strong>Contact Information:</strong> Name, email address, phone number, and mailing address.</li>
          <li className="pl-4 border-l-2 border-accent"><strong>Housing Inquiry Information:</strong> Information you provide when submitting a housing inquiry or referral, including background and eligibility details.</li>
          <li className="pl-4 border-l-2 border-accent"><strong>Communications:</strong> Records of your correspondence with us, including emails and contact form submissions.</li>
          <li className="pl-4 border-l-2 border-accent"><strong>Business Information:</strong> Company name, role, and operational details provided during onboarding or partnership inquiries.</li>
          <li className="pl-4 border-l-2 border-accent"><strong>Website Usage:</strong> Information about how you use our websites, including IP address, browser type, and pages visited.</li>
          <li className="pl-4 border-l-2 border-accent"><strong>SMS/Text Messaging:</strong> Mobile phone number and opt-in consent if you choose to receive SMS communications from us.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-foreground mb-3">How We Use Your Information</h2>
        <ul className="space-y-2 text-sm text-foreground leading-relaxed">
          <li className="pl-4 border-l-2 border-accent">To provide, operate, and improve our services and housing programs.</li>
          <li className="pl-4 border-l-2 border-accent">To communicate with you about your inquiries, applications, and service participation.</li>
          <li className="pl-4 border-l-2 border-accent">To send you service updates and communications where you have opted in.</li>
          <li className="pl-4 border-l-2 border-accent">To process referrals and placements in coordination with partner organizations.</li>
          <li className="pl-4 border-l-2 border-accent">To comply with legal obligations and regulatory requirements.</li>
          <li className="pl-4 border-l-2 border-accent">To send SMS/text messages where you have provided explicit consent.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-foreground mb-3">How We Share Your Information</h2>
        <p className="text-sm text-foreground leading-relaxed mb-3">
          We do not sell your personal information. We may share information with:
        </p>
        <ul className="space-y-2 text-sm text-foreground leading-relaxed mb-4">
          <li className="pl-4 border-l-2 border-accent"><strong>Service Providers:</strong> Vendors and partners who assist us in operating our websites and services, bound by confidentiality agreements.</li>
          <li className="pl-4 border-l-2 border-accent"><strong>Affiliated Entities:</strong> Our subsidiary companies and affiliates within the RE Jones Global family of companies, for operational purposes.</li>
          <li className="pl-4 border-l-2 border-accent"><strong>Referral Partners:</strong> Courts, agencies, and nonprofit organizations involved in housing placements, with applicable consent.</li>
          <li className="pl-4 border-l-2 border-accent"><strong>Legal Requirements:</strong> When required by law, court order, or to protect the rights and safety of individuals or staff.</li>
        </ul>
        <p className="text-sm text-foreground leading-relaxed font-medium bg-muted px-4 py-3 rounded-lg border-l-4 border-accent">
          All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-foreground mb-3">Data Security</h2>
        <p className="text-sm text-foreground leading-relaxed">
          We implement reasonable technical and organizational measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet is 100% secure.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-foreground mb-3">Your Rights</h2>
        <p className="text-sm text-foreground leading-relaxed mb-3">You have the right to:</p>
        <ul className="space-y-2 text-sm text-foreground leading-relaxed">
          <li className="pl-4 border-l-2 border-accent">Access, correct, or request deletion of your personal information.</li>
          <li className="pl-4 border-l-2 border-accent">Opt out of SMS communications at any time by texting STOP or contacting us directly.</li>
          <li className="pl-4 border-l-2 border-accent">Request information about what personal data we hold about you.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="font-heading font-semibold text-xl text-foreground mb-3">Contact Us</h2>
        <p className="text-sm text-foreground leading-relaxed">
          If you have questions about this Privacy Policy or how we handle your information, please contact us:
        </p>
        <div className="mt-4 text-sm text-foreground space-y-1">
          <p><strong>RE Jones Global LLC</strong></p>
          <p>Austin, Texas</p>
          <p>Email: <a href="mailto:info@rejonesglobal.com" className="text-accent underline hover:no-underline">info@rejonesglobal.com</a></p>
          <p>Phone: <a href="tel:7379990256" className="text-accent underline hover:no-underline">737-999-0256</a></p>
        </div>
      </section>
    </div>
  );
}
