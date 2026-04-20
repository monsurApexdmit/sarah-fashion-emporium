import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroBanner from "@/assets/hero-banner.jpg";

const HeroBanner = () => (
  <section className="relative h-[60vh] sm:h-[70vh] md:h-[85vh] min-h-[420px] overflow-hidden">
    <img src={heroBanner} alt="Sarah Fashion Hero" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
    <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
    <div className="relative container mx-auto px-4 h-full flex items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-xl"
      >
        <p className="text-gold font-body text-xs sm:text-sm tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">Spring/Summer 2026</p>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-background leading-tight mb-3 sm:mb-4">
          Discover Your Style with Sarah Fashion
        </h1>
        <p className="text-background/80 font-body text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed">
          Modern fashion for women and men, delivered to your doorstep.
        </p>
        <div className="flex flex-wrap gap-3 sm:gap-4">
          <Link
            to="/ladies"
            className="px-6 sm:px-8 py-3 sm:py-3.5 bg-background text-foreground font-body font-semibold text-xs sm:text-sm tracking-wider hover:bg-gold hover:text-background transition-colors rounded-sm"
          >
            SHOP LADIES
          </Link>
          <Link
            to="/gents"
            className="px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-background text-background font-body font-semibold text-xs sm:text-sm tracking-wider hover:bg-background hover:text-foreground transition-colors rounded-sm"
          >
            SHOP GENTS
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroBanner;
