import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({ title: "Subscribed!", description: "Thank you for joining our newsletter." });
      setEmail("");
    }
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-2">Stay Connected</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">Join Our Newsletter</h2>
          <p className="text-muted-foreground font-body text-sm mb-8">
            Get exclusive access to new collections, special offers, and fashion tips.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 bg-secondary text-foreground rounded-sm border border-border focus:outline-none focus:ring-2 focus:ring-gold font-body text-sm"
              required
            />
            <button type="submit" className="px-6 py-3 bg-primary text-primary-foreground font-body font-semibold text-sm hover:bg-gold transition-colors rounded-sm flex items-center justify-center gap-2 whitespace-nowrap">
              <Send size={16} /> Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
