import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const SalePage = () => {
  const saleProducts = products.filter(p => p.isOnSale);
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">Sale</h1>
        <p className="text-muted-foreground font-body mb-8">Great deals on premium fashion</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {saleProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SalePage;
