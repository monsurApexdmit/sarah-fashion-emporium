import { Link } from "react-router-dom";
import { Package } from "lucide-react";
import { useOrders } from "@/context/OrdersContext";

const statusColor: Record<string, string> = {
  Processing: "bg-gold/15 text-gold",
  Shipped: "bg-primary/10 text-primary",
  Delivered: "bg-green-500/15 text-green-700",
  Cancelled: "bg-destructive/15 text-destructive",
};

const AccountOrders = () => {
  const { orders } = useOrders();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-foreground">My Orders</h1>
        <p className="text-muted-foreground font-body mt-1">Review your past purchases and order status.</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-12 text-center">
          <Package size={40} className="mx-auto text-muted-foreground mb-3" />
          <p className="font-body text-foreground">You have no orders yet.</p>
          <Link to="/" className="inline-block mt-4 px-6 py-3 bg-gold text-primary-foreground rounded-sm text-sm font-semibold tracking-wider hover:bg-gold/90">
            START SHOPPING
          </Link>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {orders.map((order, idx) => (
            <Link
              key={order.id}
              to={`/account/orders/${order.id}`}
              className={`flex flex-col sm:flex-row sm:items-center justify-between p-5 hover:bg-secondary/40 transition-colors ${
                idx !== orders.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {order.items.slice(0, 3).map((it) => (
                    <img
                      key={it.product.id}
                      src={it.product.image}
                      alt={it.product.name}
                      className="h-12 w-12 rounded-full object-cover border-2 border-background"
                    />
                  ))}
                </div>
                <div>
                  <p className="font-body font-semibold text-foreground">{order.id}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleString()} · {order.items.length} item(s)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-3 sm:mt-0">
                <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${statusColor[order.status]}`}>
                  {order.status}
                </span>
                <span className="font-body font-semibold text-foreground">${order.total.toFixed(2)}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default AccountOrders;
