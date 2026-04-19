import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CartItem } from "@/types/product";
import { useAuth, Address } from "./AuthContext";

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  createdAt: string;
  shippingAddress: Address & { fullName: string; phone: string; email: string };
  paymentMethod: string;
}

interface OrdersContextType {
  orders: Order[];
  placeOrder: (data: Omit<Order, "id" | "userId" | "createdAt" | "status">) => Order | null;
  getOrder: (id: string) => Order | undefined;
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);
const ORDERS_KEY = "sf_orders";

const readAll = (): Order[] => {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
  } catch {
    return [];
  }
};

export const OrdersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }
    setOrders(readAll().filter((o) => o.userId === user.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  }, [user]);

  const placeOrder: OrdersContextType["placeOrder"] = useCallback(
    (data) => {
      if (!user) return null;
      const order: Order = {
        ...data,
        id: "ORD-" + Date.now().toString(36).toUpperCase(),
        userId: user.id,
        status: "Processing",
        createdAt: new Date().toISOString(),
      };
      const all = readAll();
      all.push(order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(all));
      setOrders((prev) => [order, ...prev]);
      return order;
    },
    [user]
  );

  const getOrder = useCallback((id: string) => orders.find((o) => o.id === id), [orders]);

  return (
    <OrdersContext.Provider value={{ orders, placeOrder, getOrder }}>{children}</OrdersContext.Provider>
  );
};

export const useOrders = () => {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within OrdersProvider");
  return ctx;
};
