import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-24 text-center">
          <ShoppingBag size={64} className="mx-auto text-muted-foreground/30 mb-4" />
          <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Your Cart is Empty</h1>
          <p className="text-muted-foreground font-body mb-6">Looks like you haven't added anything yet.</p>
          <Link to="/" className="inline-block px-8 py-3 bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold transition-colors rounded-sm">
            CONTINUE SHOPPING
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.product.id} className="flex gap-3 sm:gap-4 p-3 sm:p-4 bg-card border border-border rounded-lg">
                <Link to={`/product/${item.product.id}`} className="w-20 h-24 sm:w-24 sm:h-32 rounded overflow-hidden flex-shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" loading="lazy" />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="min-w-0">
                    <Link to={`/product/${item.product.id}`} className="font-heading text-sm sm:text-base font-semibold text-foreground hover:text-gold transition-colors line-clamp-2">{item.product.name}</Link>
                    <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-xs text-muted-foreground font-body mt-1">
                      {item.size && <span>Size: {item.size}</span>}
                      {item.color && <span>Color: {item.color}</span>}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2 gap-2 flex-wrap">
                    <div className="flex items-center border border-border rounded-sm">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1.5 hover:bg-secondary"><Minus size={14} /></button>
                      <span className="px-3 text-sm font-body">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1.5 hover:bg-secondary"><Plus size={14} /></button>
                    </div>
                    <span className="font-body font-bold text-foreground text-sm sm:text-base">${((item.product.discountPrice || item.product.price) * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.product.id)} className="text-muted-foreground hover:text-destructive self-start p-1 -m-1"><X size={18} /></button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-card border border-border rounded-lg p-6 h-fit sticky top-28">
            <h2 className="font-heading text-xl font-bold text-foreground mb-4">Order Summary</h2>
            <div className="space-y-3 font-body text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="text-foreground">${totalPrice.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="text-foreground">{totalPrice >= 100 ? "Free" : "$9.99"}</span></div>
              <div className="border-t border-border pt-3 flex justify-between font-semibold text-base">
                <span className="text-foreground">Total</span>
                <span className="text-foreground">${(totalPrice + (totalPrice >= 100 ? 0 : 9.99)).toFixed(2)}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="block w-full text-center mt-6 py-4 bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider hover:bg-gold transition-colors rounded-sm"
            >
              PROCEED TO CHECKOUT
            </Link>
            <Link to="/" className="block text-center mt-3 text-sm text-muted-foreground hover:text-gold font-body">Continue Shopping</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
