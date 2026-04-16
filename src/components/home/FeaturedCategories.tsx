import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const categories = [
  { name: "Dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop", path: "/ladies?cat=Dresses" },
  { name: "Shirts", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop", path: "/gents?cat=Shirts" },
  { name: "Bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop", path: "/ladies?cat=Bags" },
  { name: "Shoes", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop", path: "/ladies?cat=Shoes" },
  { name: "Watches", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=500&fit=crop", path: "/gents?cat=Watches+%26+Accessories" },
  { name: "Ethnic Wear", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop", path: "/ladies?cat=Sarees+%2F+Ethnic+Wear" },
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
