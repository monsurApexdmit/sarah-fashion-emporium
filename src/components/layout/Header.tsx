import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Heart, User, Menu, X, LayoutDashboard, Package, LogOut, UserCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import AuthDialog from "@/components/auth/AuthDialog";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Ladies", path: "/ladies" },
  { name: "Gents", path: "/gents" },
  { name: "New Arrivals", path: "/new-arrivals" },
  { name: "Best Sellers", path: "/best-sellers" },
  { name: "Sale", path: "/sale" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
      {/* Top banner */}
      <div className="bg-primary text-primary-foreground text-center text-[11px] sm:text-xs py-2 tracking-wider font-body flex items-center justify-center gap-2 sm:gap-3 flex-wrap px-3">
        <span className="hidden sm:inline">FREE SHIPPING ON ORDERS OVER $100 | USE CODE: <span className="font-semibold">SARAH20</span></span>
        <span className="sm:hidden">FREE SHIPPING $100+ · CODE <span className="font-semibold">SARAH20</span></span>
        <Link to="/track-order" className="underline underline-offset-2 hover:text-gold transition-colors">Track Order</Link>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile menu toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-foreground">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="font-heading text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground whitespace-nowrap">
            Sarah <span className="text-gold">Fashion</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-gold ${
                  location.pathname === link.path ? "text-gold" : "text-foreground"
                } ${link.name === "Sale" ? "text-accent font-semibold" : ""}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-foreground hover:text-gold transition-colors">
              <Search size={20} />
            </button>
            <Link to="/wishlist" className="p-2 text-foreground hover:text-gold transition-colors relative">
              <Heart size={20} />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-accent-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-semibold">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="p-2 text-foreground hover:text-gold transition-colors relative">
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-accent-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-semibold">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Account */}
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="hidden sm:flex items-center gap-2 p-1.5 text-foreground hover:text-gold transition-colors rounded-full">
                    <div className="h-8 w-8 rounded-full bg-gold text-primary-foreground flex items-center justify-center text-xs font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-background z-50">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span className="font-semibold text-foreground">{user.name}</span>
                      <span className="text-xs text-muted-foreground font-normal truncate">{user.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/account")} className="cursor-pointer">
                    <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/account/profile")} className="cursor-pointer">
                    <UserCircle2 className="mr-2 h-4 w-4" /> My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/account/orders")} className="cursor-pointer">
                    <Package className="mr-2 h-4 w-4" /> My Orders
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" /> Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="hidden sm:block p-2 text-foreground hover:text-gold transition-colors"
                aria-label="Login or Sign up"
              >
                <User size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-4 animate-fade-in">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full px-4 py-3 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gold font-body text-sm"
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-background border-t border-border animate-slide-in">
          <nav className="flex flex-col py-4">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`px-6 py-3 text-sm font-medium transition-colors hover:bg-secondary ${
                  location.pathname === link.path ? "text-gold bg-secondary" : "text-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="border-t border-border my-2" />
            {isAuthenticated && user ? (
              <>
                <Link to="/account" onClick={() => setMobileOpen(false)} className="px-6 py-3 text-sm font-medium text-foreground hover:bg-secondary">
                  Dashboard ({user.name})
                </Link>
                <Link to="/account/orders" onClick={() => setMobileOpen(false)} className="px-6 py-3 text-sm font-medium text-foreground hover:bg-secondary">
                  My Orders
                </Link>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="text-left px-6 py-3 text-sm font-medium text-destructive hover:bg-secondary"
                >
                  Sign out
                </button>
              </>
            ) : (
              <button
                onClick={() => { setMobileOpen(false); setAuthOpen(true); }}
                className="text-left px-6 py-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                Login / Sign up
              </button>
            )}
          </nav>
        </div>
      )}

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </header>
  );
};

export default Header;
