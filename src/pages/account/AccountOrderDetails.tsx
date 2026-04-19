import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useOrders } from "@/context/OrdersContext";

const AccountOrderDetails = () => {
  const { id } = useParams();
  const { getOrder } = useOrders();
  const order = id ? getOrder(id) : undefined;

  if (!order) {
    return (
      <div className="bg-card border border-border rounded-xl p-12 text-center">
        <p className="font-body text-foreground">Order not found.</p>
        <Link to="/account/orders" className="inline-block mt-4 text-sm text-gold hover:underline">
          Back to orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/account/orders" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft size={14} /> Back to orders
      </Link>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground">Order {order.id}</h1>
          <p className="text-muted-foreground font-body text-sm">
            Placed on {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <span className="self-start md:self-auto text-xs px-3 py-1.5 rounded-full bg-gold/15 text-gold font-semibold">
          {order.status}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6">
          <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Items</h2>
          <div className="divide-y divide-border">
            {order.items.map((item) => (
              <div key={item.product.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="h-20 w-20 rounded-md object-cover border border-border"
                />
                <div className="flex-1">
                  <Link to={`/product/${item.product.id}`} className="font-body font-semibold text-foreground hover:text-gold">
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-muted-foreground mt-1">
                    {item.size && <>Size: {item.size} · </>}
                    {item.color && <>Color: {item.color} · </>}
                    Qty: {item.quantity}
                  </p>
                </div>
                <p className="font-body font-semibold text-foreground">
                  ${((item.product.discountPrice || item.product.price) * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary + address */}
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Summary</h2>
            <div className="space-y-2 font-body text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{order.shipping === 0 ? "Free" : `$${order.shipping.toFixed(2)}`}</span></div>
              <div className="border-t border-border pt-2 mt-2 flex justify-between font-semibold text-base">
                <span>Total</span><span>${order.total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted-foreground pt-2">Paid with {order.paymentMethod}</p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Shipping to</h2>
            <div className="font-body text-sm text-foreground space-y-0.5">
              <p className="font-semibold">{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              <p>{order.shippingAddress.country}</p>
              <p className="pt-2 text-muted-foreground">{order.shippingAddress.phone}</p>
              <p className="text-muted-foreground">{order.shippingAddress.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountOrderDetails;
