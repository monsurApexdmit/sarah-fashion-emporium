import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-2">Get In Touch</p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground">Contact Us</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-8">
            <p className="text-muted-foreground font-body leading-relaxed">Have a question, feedback, or need help with an order? We'd love to hear from you.</p>
            {[
              { icon: Mail, label: "Email", value: "hello@sarahfashion.com" },
              { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
              { icon: MapPin, label: "Address", value: "123 Fashion Avenue, New York, NY 10001" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-gold" />
                </div>
                <div>
                  <p className="font-body text-sm font-semibold text-foreground">{label}</p>
                  <p className="font-body text-sm text-muted-foreground">{value}</p>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your Name" className="w-full px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
            <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Your Email" className="w-full px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
            <input value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} placeholder="Subject" className="w-full px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold" />
            <textarea required value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Your Message" rows={5} className="w-full px-4 py-3 bg-secondary border border-border rounded-sm font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold resize-none" />
            <button type="submit" className="w-full py-3.5 bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold transition-colors rounded-sm flex items-center justify-center gap-2">
              <Send size={16} /> SEND MESSAGE
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
