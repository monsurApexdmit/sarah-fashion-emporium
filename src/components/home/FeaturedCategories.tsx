import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const categories = [
  { name: "Burka", image: "https://images.unsplash.com/photo-1611042553365-9b101441c135?w=400&h=500&fit=crop", path: "/ladies?cat=Burka" },
  { name: "Hijab", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop", path: "/ladies?cat=Hijab" },
  { name: "Abaya", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=500&fit=crop", path: "/ladies?cat=Abaya" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop", path: "/ladies?cat=Modest+Accessories" },
  { name: "Dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop", path: "/ladies?cat=Dresses" },
  { name: "Shirts", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop", path: "/gents?cat=Shirts" },
];

const FeaturedCategories = () => (
  <section className="py-16 md:py-24 container mx-auto px-4">
    <div className="text-center mb-12">
      <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-2">Explore</p>
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">Shop by Category</h2>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
        >
          <Link to={cat.path} className="group relative block aspect-[3/4] rounded-lg overflow-hidden">
            <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="font-heading text-lg md:text-xl font-bold text-background">{cat.name}</h3>
              <p className="text-background/70 text-xs font-body mt-1 group-hover:text-gold transition-colors">Shop Now →</p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  </section>
);

export default FeaturedCategories;
