import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const ReturnPolicy = () => (
  <div className="min-h-screen">
    <Header />
    <main className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
      <h1 className="font-heading text-4xl font-bold text-foreground mb-8">Return Policy</h1>
      <div className="prose font-body text-muted-foreground space-y-6">
        <p>We want you to be completely satisfied with your purchase. If you're not happy with your order, we offer a hassle-free return policy.</p>
        <h2 className="font-heading text-xl font-bold text-foreground">Return Window</h2>
        <p>You have 30 days from the date of delivery to return any item for a full refund or exchange.</p>
        <h2 className="font-heading text-xl font-bold text-foreground">Conditions</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Items must be unworn, unwashed, and in original condition</li>
          <li>All tags must be attached</li>
          <li>Items must be in original packaging</li>
          <li>Sale items are eligible for exchange only</li>
        </ul>
        <h2 className="font-heading text-xl font-bold text-foreground">How to Return</h2>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Contact our support team at hello@sarahfashion.com</li>
          <li>Receive a prepaid return shipping label</li>
          <li>Pack your item securely and ship it back</li>
          <li>Refund processed within 5-7 business days after receiving the item</li>
        </ol>
        <h2 className="font-heading text-xl font-bold text-foreground">Refund Method</h2>
        <p>Refunds are issued to the original payment method. Shipping costs are non-refundable unless the return is due to our error.</p>
      </div>
    </main>
    <Footer />
  </div>
);

export default ReturnPolicy;
