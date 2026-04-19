import { Link } from "react-router-dom";
import { Package, ShoppingBag, Heart, DollarSign, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useOrders } from "@/context/OrdersContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const Stat = ({ icon: Icon, label, value, to }: { icon: React.ElementType; label: string; value: string; to: string }) => (
  <Link
    to={to}
    className="bg-card border border-border rounded-xl p-5 hover:border-gold transition-colors group"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-wider text-muted-foreground font-body">{label}</p>
        <p className="font-heading text-2xl font-bold text-foreground mt-1">{value}</p>
      </div>
      <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-gold group-hover:text-primary-foreground transition-colors">
        <Icon size={18} />
      </div>
    </div>
  </Link>
);

const AccountDashboard = () => {
  const { user } = useAuth();
  const { orders } = useOrders();
  const { totalItems } = useCart();
  const { items: wishlist } = useWishlist();

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold text-foreground">
          Welcome back, {user?.name?.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground font-body mt-1">
          Here's a quick look at your account.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={Package} label="Orders" value={String(orders.length)} to="/account/orders" />
        <Stat icon={DollarSign} label="Total spent" value={`$${totalSpent.toFixed(2)}`} to="/account/orders" />
        <Stat icon={ShoppingBag} label="Cart items" value={String(totalItems)} to="/cart" />
        <Stat icon={Heart} label="Wishlist" value={String(wishlist.length)} to="/wishlist" />
      </div>

      {/* Recent orders */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-xl font-semibold text-foreground">Recent orders</h2>
          <Link to="/account/orders" className="text-sm text-gold hover:underline flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {orders.length === 0 ? (
          <p className="text-muted-foreground font-body text-sm py-8 text-center">
            No orders yet. <Link to="/" className="text-gold hover:underline">Start shopping</Link>
          </p>
        ) : (
          <div className="divide-y divide-border">
            {orders.slice(0, 4).map((order) => (
              <Link
                key={order.id}
                to={`/account/orders/${order.id}`}
                className="flex items-center justify-between py-3 hover:bg-secondary/40 -mx-3 px-3 rounded-md transition-colors"
              >
                <div>
                  <p className="font-body text-sm font-semibold text-foreground">{order.id}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString()} · {order.items.length} item(s)
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-body text-sm font-semibold text-foreground">${order.total.toFixed(2)}</p>
                  <p className="text-xs text-gold">{order.status}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountDashboard;
