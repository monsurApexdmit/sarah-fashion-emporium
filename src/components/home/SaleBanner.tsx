import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const SaleBanner = () => (
  <section className="py-16 md:py-24 bg-primary text-primary-foreground overflow-hidden">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto"
      >
        <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-3">Limited Time</p>
        <h2 className="font-heading text-4xl md:text-6xl font-bold mb-4">Up to 40% Off</h2>
        <p className="text-primary-foreground/70 font-body text-lg mb-8">
          Don't miss our seasonal sale. Refresh your wardrobe with premium pieces at incredible prices.
        </p>
        <Link
          to="/sale"
          className="inline-block px-10 py-4 bg-gold text-gold-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold/90 transition-colors rounded-sm"
        >
          SHOP THE SALE
        </Link>
      </motion.div>
    </div>
  </section>
);

export default SaleBanner;
