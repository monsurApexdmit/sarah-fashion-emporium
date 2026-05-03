import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { SlidersHorizontal, X } from "lucide-react";

const subcategories = ["All", "Burka", "Hijab", "Abaya", "Modest Accessories", "Dresses", "Tops", "Sarees / Ethnic Wear", "Bags", "Shoes", "Accessories"];

const Ladies = () => {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get("cat") || "All";
  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [sortBy, setSortBy] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let items = products.filter(p => p.category === "ladies");
    if (selectedCat !== "All") items = items.filter(p => p.subcategory === selectedCat);
    if (sortBy === "price-low") items.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    if (sortBy === "price-high") items.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    if (sortBy === "rating") items.sort((a, b) => b.rating - a.rating);
    return items;
  }, [selectedCat, sortBy]);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">Ladies' Fashion</h1>
          <p className="text-muted-foreground font-body">Discover our curated collection for women</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {subcategories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 text-sm font-body rounded-full border transition-colors ${
                  selectedCat === cat ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:border-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setFiltersOpen(!filtersOpen)} className="md:hidden flex items-center gap-2 text-sm font-body text-foreground">
              <SlidersHorizontal size={16} /> Filters
            </button>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-3 py-2 text-sm font-body bg-secondary border border-border rounded-sm text-foreground"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground font-body py-12">No products found in this category.</p>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Ladies;
