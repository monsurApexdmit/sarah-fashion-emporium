import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Privacy = () => (
  <div className="min-h-screen">
    <Header />
    <main className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
      <h1 className="font-heading text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
      <div className="prose font-body text-muted-foreground space-y-6">
        <p>At Sarah Fashion, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information.</p>
        <h2 className="font-heading text-xl font-bold text-foreground">Information We Collect</h2>
        <p>We collect information you provide directly, such as your name, email, shipping address, and payment details when you make a purchase or create an account.</p>
        <h2 className="font-heading text-xl font-bold text-foreground">How We Use Your Information</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Process and fulfill your orders</li>
          <li>Send order confirmations and updates</li>
          <li>Provide customer support</li>
          <li>Send promotional emails (with your consent)</li>
          <li>Improve our website and services</li>
        </ul>
        <h2 className="font-heading text-xl font-bold text-foreground">Data Security</h2>
        <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
        <h2 className="font-heading text-xl font-bold text-foreground">Contact Us</h2>
        <p>If you have questions about our privacy practices, please contact us at hello@sarahfashion.com.</p>
      </div>
    </main>
    <Footer />
  </div>
);

export default Privacy;
