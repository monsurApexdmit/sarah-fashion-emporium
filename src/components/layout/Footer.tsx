import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h3 className="font-heading text-2xl font-bold mb-4">Sarah <span className="text-gold">Fashion</span></h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed font-body">
            Modern fashion for women and men. Discover curated collections that blend elegance with everyday style.
          </p>
          <div className="flex gap-4 mt-6">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2.5 font-body text-sm">
            {[["About Us", "/about"],["Ladies", "/ladies"],["Gents", "/gents"],["New Arrivals", "/new-arrivals"],["Sale", "/sale"]].map(([label, path]) => (
              <li key={path}><Link to={path} className="text-primary-foreground/70 hover:text-gold transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Policies</h4>
          <ul className="space-y-2.5 font-body text-sm">
            {[["Privacy Policy", "/privacy"],["Return Policy", "/return-policy"],["Terms & Conditions", "/terms"],["FAQ", "/faq"]].map(([label, path]) => (
              <li key={path}><Link to={path} className="text-primary-foreground/70 hover:text-gold transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 font-body text-sm text-primary-foreground/70">
            <li className="flex items-center gap-3"><Mail size={16} className="text-gold" /> hello@sarahfashion.com</li>
            <li className="flex items-center gap-3"><Phone size={16} className="text-gold" /> +1 (555) 123-4567</li>
            <li className="flex items-center gap-3"><MapPin size={16} className="text-gold" /> 123 Fashion Ave, NY</li>
          </ul>
          <div className="mt-6">
            <p className="text-xs text-primary-foreground/50 mb-2">Payment Methods</p>
            <div className="flex gap-2 text-xs text-primary-foreground/60 font-body">
              <span className="px-2 py-1 border border-primary-foreground/20 rounded">Visa</span>
              <span className="px-2 py-1 border border-primary-foreground/20 rounded">Mastercard</span>
              <span className="px-2 py-1 border border-primary-foreground/20 rounded">PayPal</span>
              <span className="px-2 py-1 border border-primary-foreground/20 rounded">Apple Pay</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-6 text-center text-xs text-primary-foreground/50 font-body">
        © {new Date().getFullYear()} Sarah Fashion. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
