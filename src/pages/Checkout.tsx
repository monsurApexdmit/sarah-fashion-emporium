import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useOrders } from "@/context/OrdersContext";
import { toast } from "@/hooks/use-toast";
import { CheckCircle } from "lucide-react";
import AuthDialog from "@/components/auth/AuthDialog";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();

  const [authOpen, setAuthOpen] = useState(false);
  const [placedId, setPlacedId] = useState<string | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("");
  const [card, setCard] = useState("");

  // Prefill from profile when user logs in
  useEffect(() => {
    if (!user) return;
    const [fn, ...rest] = user.name.split(" ");
    setFirstName((p) => p || fn || "");
    setLastName((p) => p || rest.join(" "));
    setEmail((p) => p || user.email);
    setPhone((p) => p || user.phone || "");
    setStreet((p) => p || user.address?.street || "");
    setCity((p) => p || user.address?.city || "");
    setState((p) => p || user.address?.state || "");
    setZip((p) => p || user.address?.zip || "");
    setCountry((p) => p || user.address?.country || "");
  }, [user]);

  // Open auth dialog automatically if not signed in
  useEffect(() => {
    if (!isAuthenticated) setAuthOpen(true);
  }, [isAuthenticated]);

  const shipping = totalPrice >= 100 ? 0 : 9.99;
  const total = totalPrice + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setAuthOpen(true);
      toast({ title: "Please sign in", description: "You need an account to place an order." });
      return;
    }
    if (items.length === 0) {
      toast({ title: "Your cart is empty", variant: "destructive" });
      return;
    }
    const order = placeOrder({
      items,
      subtotal: totalPrice,
      shipping,
      total,
      shippingAddress: {
        fullName: `${firstName} ${lastName}`.trim(),
        phone,
        email,
        street,
        city,
        state,
        zip,
        country,
      },
      paymentMethod: card ? `Card ending ${card.slice(-4)}` : "Card",
    });
    if (!order) return;
    clearCart();
    setPlacedId(order.id);
    toast({ title: "Order placed!", description: `Confirmation ${order.id}` });
  };

  if (placedId) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-24 text-center">
          <CheckCircle size={64} className="mx-auto text-gold mb-4" />
          <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Thank You!</h1>
          <p className="text-muted-foreground font-body mb-2">Your order has been placed successfully.</p>
          <p className="font-body text-foreground mb-6">Confirmation: <span className="font-semibold">{placedId}</span></p>
          <div className="flex gap-3 justify-center flex-wrap">
            <button
              onClick={() => navigate(`/account/orders/${placedId}`)}
              className="px-8 py-3 bg-gold text-primary-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold/90 rounded-sm"
            >
              VIEW ORDER
            </button>
            <Link to="/" className="px-8 py-3 bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold transition-colors rounded-sm">
              CONTINUE SHOPPING
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Checkout</h1>
        {!isAuthenticated && (
          <p className="text-sm text-muted-foreground mb-6">
            Please <button type="button" onClick={() => setAuthOpen(true)} className="text-gold underline">sign in or create an account</button> to place an order.
          </p>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First Name" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                <input required value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last Name" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
              </div>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Shipping Address</h2>
              <div className="space-y-4">
                <input required value={street} onChange={(e) => setStreet(e.target.value)} placeholder="Street Address" className="w-full px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                  <input required value={state} onChange={(e) => setState(e.target.value)} placeholder="State" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                  <input required value={zip} onChange={(e) => setZip(e.target.value)} placeholder="ZIP Code" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                </div>
                <input required value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" className="w-full px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
              </div>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Payment Method</h2>
              <div className="space-y-4">
                <input required value={card} onChange={(e) => setCard(e.target.value)} placeholder="Card Number" className="w-full px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="MM/YY" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                  <input required placeholder="CVV" className="px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
                </div>
              </div>
            </div>
          </div>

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
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
              <div className="border-t border-border pt-2 flex justify-between font-semibold text-base">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button type="submit" className="w-full mt-6 py-4 bg-gold text-gold-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold/90 transition-colors rounded-sm">
              PLACE ORDER
            </button>
          </div>
        </form>
      </main>
      <Footer />
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </div>
  );
};

export default Checkout;
