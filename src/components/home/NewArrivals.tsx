import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const NewArrivals = () => {
  const newProducts = products.filter(p => p.isNew).slice(0, 4);
  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-2">Just In</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">New Arrivals</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
