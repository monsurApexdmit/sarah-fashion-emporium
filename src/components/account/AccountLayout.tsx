import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, UserCircle2, Package, Heart, ShoppingBag, LogOut } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { to: "/account", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/account/profile", label: "Profile", icon: UserCircle2 },
  { to: "/account/orders", label: "Orders", icon: Package },
  { to: "/wishlist", label: "Wishlist", icon: Heart },
  { to: "/cart", label: "Cart", icon: ShoppingBag },
];

const AccountLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="bg-card border border-border rounded-xl p-5 h-fit lg:sticky lg:top-28">
            <div className="flex items-center gap-3 pb-5 border-b border-border">
              <div className="h-12 w-12 rounded-full bg-gold text-primary-foreground flex items-center justify-center font-heading font-semibold text-lg">
                {user?.name?.charAt(0).toUpperCase() ?? "?"}
              </div>
              <div className="min-w-0">
                <p className="font-heading font-semibold text-foreground truncate">{user?.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
            </div>
            <nav className="flex flex-col gap-1 pt-4">
              {navItems.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-body transition-colors ${
                      isActive
                        ? "bg-gold text-primary-foreground"
                        : "text-foreground hover:bg-secondary"
                    }`
                  }
                >
                  <Icon size={16} />
                  {label}
                </NavLink>
              ))}
              <button
                onClick={logout}
                className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-body text-destructive hover:bg-secondary transition-colors mt-2"
              >
                <LogOut size={16} />
                Sign out
              </button>
            </nav>
          </aside>

          {/* Content */}
          <section>
            <Outlet />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AccountLayout;
