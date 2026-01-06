import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

// Products
export function useProducts() {
  return useQuery({
    queryKey: [api.products.list.path],
    queryFn: async () => {
      const res = await fetch(api.products.list.path);
      if (!res.ok) throw new Error("Failed to fetch products");
      return api.products.list.responses[200].parse(await res.json());
    },
  });
}

// Retailers
export function useRetailers() {
  return useQuery({
    queryKey: [api.retailers.list.path],
    queryFn: async () => {
      const res = await fetch(api.retailers.list.path);
      if (!res.ok) throw new Error("Failed to fetch retailers");
      return api.retailers.list.responses[200].parse(await res.json());
    },
  });
}

// Orders
export function useOrders() {
  return useQuery({
    queryKey: [api.orders.list.path],
    queryFn: async () => {
      const res = await fetch(api.orders.list.path);
      if (!res.ok) throw new Error("Failed to fetch orders");
      return api.orders.list.responses[200].parse(await res.json());
    },
  });
}

export function useOrder(id: number) {
  return useQuery({
    queryKey: [api.orders.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.orders.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch order");
      return api.orders.get.responses[200].parse(await res.json());
    },
  });
}

export function useOrderItems(orderId: number) {
  return useQuery({
    queryKey: [api.orders.getItems.path, orderId],
    queryFn: async () => {
      const url = buildUrl(api.orders.getItems.path, { id: orderId });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch order items");
      return api.orders.getItems.responses[200].parse(await res.json());
    },
    enabled: !!orderId,
  });
}

// Deliveries
export function useDeliveries() {
  return useQuery({
    queryKey: [api.deliveries.list.path],
    queryFn: async () => {
      const res = await fetch(api.deliveries.list.path);
      if (!res.ok) throw new Error("Failed to fetch deliveries");
      return api.deliveries.list.responses[200].parse(await res.json());
    },
  });
}

// Inventory
export function useInventory() {
  return useQuery({
    queryKey: [api.inventory.list.path],
    queryFn: async () => {
      const res = await fetch(api.inventory.list.path);
      if (!res.ok) throw new Error("Failed to fetch inventory");
      return api.inventory.list.responses[200].parse(await res.json());
    },
  });
}

// Stats Summary
export function useStatsSummary() {
  return useQuery({
    queryKey: [api.stats.summary.path],
    queryFn: async () => {
      const res = await fetch(api.stats.summary.path);
      if (!res.ok) throw new Error("Failed to fetch stats");
      return api.stats.summary.responses[200].parse(await res.json());
    },
  });
}
