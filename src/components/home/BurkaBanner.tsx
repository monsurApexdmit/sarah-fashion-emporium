import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const BurkaBanner = () => (
  <section className="container mx-auto px-4 py-12 md:py-20">
    <div className="relative overflow-hidden rounded-2xl bg-secondary">
      <img
        src="https://images.unsplash.com/photo-1611042553365-9b101441c135?w=1600&h=900&fit=crop"
        alt="Modest fashion Burka collection"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative px-6 sm:px-12 py-12 sm:py-20 max-w-xl"
      >
        <p className="text-gold font-body text-xs sm:text-sm tracking-[0.3em] uppercase mb-3">New Collection</p>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-background leading-tight mb-4">
          Modest Elegance — Burka & Abaya Collection
        </h2>
        <p className="text-background/85 font-body text-sm sm:text-base mb-6">
          Discover beautifully crafted burkas, abayas and hijabs designed for modern modesty.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/ladies?cat=Burka"
            className="px-6 py-3 bg-background text-foreground font-body font-semibold text-xs sm:text-sm tracking-wider hover:bg-gold hover:text-background transition-colors rounded-sm"
          >
            SHOP BURKA
          </Link>
          <Link
            to="/ladies?cat=Hijab"
            className="px-6 py-3 border-2 border-background text-background font-body font-semibold text-xs sm:text-sm tracking-wider hover:bg-background hover:text-foreground transition-colors rounded-sm"
          >
            SHOP HIJAB
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

export default BurkaBanner;
