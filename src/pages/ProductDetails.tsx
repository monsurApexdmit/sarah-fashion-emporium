import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Heart, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const allImages = useMemo(() => {
    if (!product) return [];
    return product.images && product.images.length > 0 ? product.images : [product.image];
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="font-heading text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
          <Link to="/" className="text-gold font-body hover:underline">Back to Home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12 pb-32 md:pb-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-body text-muted-foreground mb-8">
          <Link to="/" className="hover:text-gold">Home</Link>
          <span>/</span>
          <Link to={`/${product.category}`} className="hover:text-gold capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Image Gallery */}
          <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-secondary relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIndex}
                  src={allImages[activeImageIndex]}
                  alt={`${product.name} - Image ${activeImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>
              {/* Image counter */}
              {allImages.length > 1 && (
                <div className="absolute bottom-3 right-3 bg-foreground/60 text-background text-xs font-body px-2.5 py-1 rounded-full backdrop-blur-sm">
                  {activeImageIndex + 1} / {allImages.length}
                </div>
              )}
            </div>
            {/* Thumbnails */}
            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`w-20 h-24 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all duration-200 ${
                      activeImageIndex === i
                        ? "border-gold ring-1 ring-gold/30"
                        : "border-border hover:border-muted-foreground opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-gold font-body text-sm tracking-[0.2em] uppercase mb-2">{product.subcategory}</p>
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-border"} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground font-body">({product.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-heading text-3xl font-bold text-foreground">${product.discountPrice || product.price}</span>
                {product.discountPrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through font-body">${product.price}</span>
                    <span className="text-sm bg-accent text-accent-foreground px-2 py-1 rounded-full font-body font-semibold">
                      {Math.round((1 - product.discountPrice / product.price) * 100)}% OFF
                    </span>
                  </>
                )}
              </div>
            </div>

            <p className="text-muted-foreground font-body leading-relaxed">{product.description}</p>

            {/* Size */}
            {product.sizes && (
              <div>
                <p className="font-body text-sm font-semibold text-foreground mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-sm font-body border rounded-sm transition-colors ${
                        selectedSize === size ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:border-gold"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color */}
            {product.colors && (
              <div>
                <p className="font-body text-sm font-semibold text-foreground mb-2">Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-sm font-body border rounded-sm transition-colors ${
                        selectedColor === color ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:border-gold"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p className="font-body text-sm font-semibold text-foreground mb-2">Quantity</p>
              <div className="flex items-center border border-border rounded-sm w-fit">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-secondary transition-colors">
                  <Minus size={16} />
                </button>
                <span className="px-6 font-body font-semibold">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-secondary transition-colors">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => addToCart(product, quantity, selectedSize, selectedColor)}
                className="flex-1 py-4 bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold transition-colors rounded-sm"
              >
                ADD TO CART
              </button>
              <button
                onClick={() => wishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
                className={`w-14 border rounded-sm flex items-center justify-center transition-colors ${
                  wishlisted ? "bg-accent/10 border-accent text-accent" : "border-border text-foreground hover:border-gold"
                }`}
              >
                <Heart size={20} className={wishlisted ? "fill-accent" : ""} />
              </button>
            </div>

            {/* Info */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              {[
                { icon: Truck, label: "Free Shipping", desc: "Over $100" },
                { icon: RotateCcw, label: "Easy Returns", desc: "30 days" },
                { icon: Shield, label: "Secure Checkout", desc: "100% safe" },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="text-center">
                  <Icon size={20} className="mx-auto mb-1 text-gold" />
                  <p className="text-xs font-body font-semibold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground font-body">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16 md:mt-24">
            <h2 className="font-heading text-2xl font-bold text-foreground mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </main>
      <Footer />

      {/* Mobile sticky add-to-cart */}
      <div
        className="md:hidden fixed inset-x-0 bottom-16 z-40 bg-background/95 backdrop-blur-md border-t border-border px-4 py-3 flex items-center gap-3 shadow-lg"
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      >
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-body">Price</span>
          <span className="font-heading text-lg font-bold text-foreground leading-none">
            ${product.discountPrice || product.price}
          </span>
        </div>
        <button
          onClick={() => addToCart(product, quantity, selectedSize, selectedColor)}
          className="flex-1 py-3 bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold transition-colors rounded-sm"
        >
          ADD TO CART
        </button>
        <button
          onClick={() => wishlisted ? removeFromWishlist(product.id) : addToWishlist(product)}
          aria-label="Toggle wishlist"
          className={`h-11 w-11 border rounded-sm flex items-center justify-center shrink-0 ${
            wishlisted ? "bg-accent/10 border-accent text-accent" : "border-border text-foreground"
          }`}
        >
          <Heart size={18} className={wishlisted ? "fill-accent" : ""} />
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
