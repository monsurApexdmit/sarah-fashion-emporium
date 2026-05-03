import { Link, useLocation } from "react-router-dom";
import { Home, Store, Heart, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/ladies", label: "Shop", icon: Store },
  { to: "/wishlist", label: "Wishlist", icon: Heart, key: "wishlist" as const },
  { to: "/cart", label: "Cart", icon: ShoppingBag, key: "cart" as const },
  { to: "/account", label: "Account", icon: User },
];

const MobileBottomNav = () => {
  const { pathname } = useLocation();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { isAuthenticated } = useAuth();

  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 backdrop-blur-md border-t border-border"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Mobile navigation"
    >
      <ul className="grid grid-cols-5">
        {items.map((it) => {
          const Icon = it.icon;
          const active = pathname === it.to || (it.to !== "/" && pathname.startsWith(it.to));
          const to = it.to === "/account" && !isAuthenticated ? "/account" : it.to;
          const badge =
            it.key === "cart" ? totalItems : it.key === "wishlist" ? wishlistItems.length : 0;
          return (
            <li key={it.label}>
              <Link
                to={to}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-body transition-colors relative",
                  active ? "text-gold" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span className="relative">
                  <Icon size={20} strokeWidth={active ? 2.4 : 1.8} />
                  {badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-accent text-accent-foreground text-[9px] min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center font-semibold">
                      {badge}
                    </span>
                  )}
                </span>
                <span>{it.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MobileBottomNav;
