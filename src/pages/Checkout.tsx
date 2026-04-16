import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { toast } from "@/hooks/use-toast";
import { CheckCircle } from "lucide-react";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
    toast({ title: "Order Placed!", description: "Your order has been placed successfully." });
  };

  if (placed) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-24 text-center">
          <CheckCircle size={64} className="mx-auto text-gold mb-4" />
          <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Thank You!</h1>
          <p className="text-muted-foreground font-body mb-6">Your order has been placed successfully. We'll send you a confirmation email shortly.</p>
          <Link to="/" className="inline-block px-8 py-3 bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold transition-colors rounded-sm">
            CONTINUE SHOPPING
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-8">Checkout</h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Contact */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required placeholder="First Name" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                <input required placeholder="Last Name" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                <input required type="email" placeholder="Email" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                <input required placeholder="Phone" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
              </div>
            </div>
            {/* Shipping */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Shipping Address</h2>
              <div className="space-y-4">
                <input required placeholder="Street Address" className="w-full px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input required placeholder="City" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                  <input required placeholder="State" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                  <input required placeholder="ZIP Code" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                </div>
              </div>
            </div>
            {/* Payment */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Payment Method</h2>
              <div className="space-y-4">
                <input required placeholder="Card Number" className="w-full px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="MM/YY" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                  <input required placeholder="CVV" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                </div>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="bg-card border border-border rounded-lg p-6 h-fit sticky top-28">
            <h2 className="font-heading text-xl font-bold text-foreground mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {items.map(item => (
                <div key={item.product.id} className="flex justify-between text-sm font-body">
                  <span className="text-foreground">{item.product.name} × {item.quantity}</span>
                  <span className="text-foreground">${((item.product.discountPrice || item.product.price) * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 space-y-2 font-body text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{totalPrice >= 100 ? "Free" : "$9.99"}</span></div>
              <div className="border-t border-border pt-2 flex justify-between font-semibold text-base">
                <span>Total</span>
                <span>${(totalPrice + (totalPrice >= 100 ? 0 : 9.99)).toFixed(2)}</span>
              </div>
            </div>
            <button type="submit" className="w-full mt-6 py-4 bg-gold text-gold-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold/90 transition-colors rounded-sm">
              PLACE ORDER
            </button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
