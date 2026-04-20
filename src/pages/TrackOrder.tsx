import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Package, CheckCircle2, Truck, Home, Search, Clock, MapPin } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Order } from "@/context/OrdersContext";
import { toast } from "@/hooks/use-toast";

const ORDERS_KEY = "sf_orders";

interface Step {
  key: Order["status"] | "Confirmed";
  label: string;
  description: string;
  icon: typeof Package;
}

const steps: Step[] = [
  { key: "Confirmed", label: "Order Confirmed", description: "We received your order", icon: CheckCircle2 },
  { key: "Processing", label: "Processing", description: "Preparing your items", icon: Package },
  { key: "Shipped", label: "Shipped", description: "On the way to you", icon: Truck },
  { key: "Delivered", label: "Delivered", description: "Package delivered", icon: Home },
];

const computeProgress = (order: Order): number => {
  if (order.status === "Cancelled") return -1;
  if (order.status === "Delivered") return 3;
  const ageMs = Date.now() - new Date(order.createdAt).getTime();
  const hours = ageMs / (1000 * 60 * 60);
  // Auto-advance based on time so demo orders feel alive
  if (hours >= 72) return 3;
  if (hours >= 24) return 2;
  if (hours >= 1) return 1;
  return 0;
};

const TrackOrder = () => {
  const [params, setParams] = useSearchParams();
  const [orderId, setOrderId] = useState(params.get("id") || "");
  const [email, setEmail] = useState(params.get("email") || "");
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  const findOrder = (id: string, mail: string) => {
    try {
      const all: Order[] = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
      return (
        all.find(
          (o) =>
            o.id.toLowerCase() === id.trim().toLowerCase() &&
            o.shippingAddress.email.toLowerCase() === mail.trim().toLowerCase()
        ) || null
      );
    } catch {
      return null;
    }
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim() || !email.trim()) {
      toast({ title: "Missing info", description: "Please enter both order ID and email." });
      return;
    }
    const found = findOrder(orderId, email);
    setOrder(found);
    setSearched(true);
    setParams({ id: orderId, email });
    if (!found) {
      toast({
        title: "Order not found",
        description: "Check your order ID and the email used at checkout.",
        variant: "destructive",
      });
    }
  };

  const progress = order ? computeProgress(order) : -1;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">Track Your Order</h1>
          <p className="text-muted-foreground mt-2 font-body text-sm">
            Enter your order ID and email to see real-time delivery status.
          </p>
        </div>

        <form
          onSubmit={handleTrack}
          className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="orderId">Order ID</Label>
              <Input
                id="orderId"
                placeholder="ORD-XXXXXXXX"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <Button type="submit" className="w-full bg-gold hover:bg-gold/90 text-primary-foreground">
            <Search size={16} /> Track Order
          </Button>
        </form>

        {searched && !order && (
          <div className="mt-8 text-center bg-secondary/40 border border-border rounded-xl p-8">
            <Package className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
            <p className="font-heading text-lg text-foreground">No order found</p>
            <p className="text-sm text-muted-foreground mt-1 font-body">
              Double-check your order ID and the email used at checkout.
            </p>
          </div>
        )}

        {order && (
          <div className="mt-8 space-y-6 animate-fade-in">
            {/* Summary */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-wider">Order ID</p>
                  <p className="font-heading text-lg font-semibold text-foreground">{order.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-wider">Total</p>
                  <p className="font-heading text-lg font-semibold text-foreground">
                    ${order.total.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 text-sm font-body">
                <div className="flex items-start gap-2 text-muted-foreground">
                  <Clock size={16} className="mt-0.5 shrink-0" />
                  <span>Placed on {new Date(order.createdAt).toLocaleString()}</span>
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin size={16} className="mt-0.5 shrink-0" />
                  <span>
                    {order.shippingAddress.fullName}, {order.shippingAddress.city},{" "}
                    {order.shippingAddress.country}
                  </span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-heading text-lg font-semibold text-foreground mb-6">Delivery Status</h2>

              {progress === -1 ? (
                <div className="text-center py-6">
                  <p className="font-heading text-destructive text-lg">Order Cancelled</p>
                  <p className="text-sm text-muted-foreground mt-1 font-body">
                    This order has been cancelled.
                  </p>
                </div>
              ) : (
                <ol className="relative space-y-6">
                  {steps.map((step, idx) => {
                    const reached = idx <= progress;
                    const current = idx === progress;
                    const Icon = step.icon;
                    return (
                      <li key={step.key} className="flex gap-4 items-start relative">
                        {idx < steps.length - 1 && (
                          <span
                            className={`absolute left-5 top-10 h-[calc(100%-1rem)] w-0.5 ${
                              idx < progress ? "bg-gold" : "bg-border"
                            }`}
                          />
                        )}
                        <div
                          className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 z-10 transition-colors ${
                            reached
                              ? "bg-gold text-primary-foreground"
                              : "bg-secondary text-muted-foreground border border-border"
                          } ${current ? "ring-4 ring-gold/20" : ""}`}
                        >
                          <Icon size={18} />
                        </div>
                        <div className="pt-1.5">
                          <p
                            className={`font-heading font-semibold ${
                              reached ? "text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {step.label}
                          </p>
                          <p className="text-sm text-muted-foreground font-body">{step.description}</p>
                          {current && (
                            <span className="inline-block mt-1.5 text-[10px] uppercase tracking-wider font-semibold bg-gold/15 text-gold px-2 py-0.5 rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>

            {/* Items */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
                Items ({order.items.length})
              </h2>
              <ul className="divide-y divide-border">
                {order.items.map((item) => (
                  <li key={item.product.id + (item.size || "") + (item.color || "")} className="py-3 flex gap-3 items-center">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-14 w-14 object-cover rounded-md border border-border"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm font-medium text-foreground truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Qty {item.quantity}
                        {item.size ? ` · Size ${item.size}` : ""}
                        {item.color ? ` · ${item.color}` : ""}
                      </p>
                    </div>
                    <span className="font-heading text-sm font-semibold text-foreground">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center">
              <Link
                to="/contact"
                className="text-sm font-body text-gold hover:underline"
              >
                Need help? Contact support →
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default TrackOrder;
