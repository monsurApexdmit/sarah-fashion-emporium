import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const BestSellersPage = () => {
  const bestSellers = products.filter(p => p.isBestSeller);
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">Best Sellers</h1>
        <p className="text-muted-foreground font-body mb-8">Our most popular items loved by customers</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BestSellersPage;
