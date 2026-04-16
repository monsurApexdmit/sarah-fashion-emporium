import { Star } from "lucide-react";
import { customerReviews } from "@/data/products";
import { motion } from "framer-motion";

const CustomerReviews = () => (
  <section className="py-16 md:py-24 bg-secondary/50">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-2">Testimonials</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">What Our Customers Say</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {customerReviews.map((review, i) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="bg-card p-6 rounded-lg border border-border"
          >
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} size={14} className={j < review.rating ? "fill-gold text-gold" : "text-border"} />
              ))}
            </div>
            <p className="text-foreground/80 font-body text-sm leading-relaxed mb-4">"{review.comment}"</p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center font-heading font-bold text-gold text-sm">
                {review.name.charAt(0)}
              </div>
              <div>
                <p className="font-body text-sm font-semibold text-foreground">{review.name}</p>
                <p className="font-body text-xs text-muted-foreground">{review.date}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CustomerReviews;
