import { pgTable, text, serial, integer, boolean, timestamp, decimal, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// 1. Products (from confectionery_products.csv)
export const products = pgTable("products", {
  id: integer("product_id").primaryKey(),
  category: text("category").notNull(),
  brand: text("brand").notNull(),
  productType: text("product_type").notNull(),
  productName: text("product_name").notNull(),
  mrp: decimal("mrp_npr").notNull(),
  wholesalePrice: decimal("wholesale_price_npr").notNull(),
  weightGrams: decimal("weight_grams").notNull(),
  shelfLifeDays: integer("shelf_life_days").notNull(),
  unitsPerCarton: integer("units_per_carton").notNull(),
  popularityScore: decimal("popularity_score").notNull(),
  isImported: boolean("is_imported").notNull(),
  unitCost: decimal("unit_cost_npr"),
});

// 2. Retailers (from retail_outlets.csv)
export const retailers = pgTable("retailers", {
  id: integer("retailer_id").primaryKey(),
  name: text("retailer_name").notNull(),
  type: text("retailer_type").notNull(),
  zone: text("zone").notNull(),
  locality: text("locality").notNull(),
  creditLimit: decimal("credit_limit_npr").notNull(),
  paymentTerms: text("payment_terms").notNull(),
  monthlyPotential: decimal("monthly_potential_npr").notNull(),
  orderFrequency: text("order_frequency").notNull(),
  operatingHours: text("operating_hours").notNull(),
  dailyCustomers: integer("daily_customers").notNull(),
  establishedDate: date("established_date"),
  isActive: boolean("is_active").notNull(),
});

// 3. Orders (from distribution_orders.csv)
export const orders = pgTable("orders", {
  id: integer("order_id").primaryKey(),
  retailerId: integer("retailer_id").references(() => retailers.id),
  orderDate: date("order_date").notNull(),
  deliveryDate: timestamp("delivery_date"),
  status: text("order_status").notNull(),
  paymentStatus: text("payment_status").notNull(),
  numItems: integer("num_items").notNull(),
  subtotal: decimal("subtotal_npr").notNull(),
  discountPercent: decimal("discount_percent").notNull(),
  finalAmount: decimal("final_amount_npr").notNull(),
  paymentMethod: text("payment_method").notNull(),
});

// 4. Order Items (from order_items_detail.csv)
export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").references(() => orders.id),
  productId: integer("product_id").references(() => products.id),
  quantityCartons: integer("quantity_cartons").notNull(),
  unitsPerCarton: integer("units_per_carton").notNull(),
  totalUnits: integer("total_units").notNull(),
  unitPrice: decimal("unit_price").notNull(),
  itemTotal: decimal("item_total").notNull(),
  rowOrderValue: decimal("row_order_value").notNull(),
});

// 5. Deliveries (from delivery_performance.csv)
export const deliveries = pgTable("deliveries", {
  id: serial("id").primaryKey(),
  deliveryDays: integer("delivery_days"), 
  orderId: integer("order_id").references(() => orders.id),
  retailerId: integer("retailer_id").references(() => retailers.id),
  route: text("route").notNull(),
  deliveryPerson: text("delivery_person").notNull(),
  vehicle: text("vehicle").notNull(),
  deliveryDate: timestamp("delivery_date").notNull(),
  departureTime: timestamp("departure_time"),
  arrivalTime: timestamp("arrival_time"),
  travelTimeMinutes: integer("travel_time_minutes"),
  unloadingTimeMinutes: integer("unloading_time_minutes"),
  totalTimeMinutes: integer("total_time_minutes"),
  distanceKm: decimal("distance_km"),
  fuelCost: decimal("fuel_cost_npr"),
  onTimeDelivery: boolean("on_time_delivery"),
  deliveryRating: decimal("delivery_rating"),
  issues: text("issues"),
  deliveryStatus: text("delivery_status"),
});

// 6. Inventory (from retailer_inventory.csv)
export const inventory = pgTable("inventory", {
  id: integer("inventory_id").primaryKey(),
  retailerId: integer("retailer_id").references(() => retailers.id),
  productId: integer("product_id").references(() => products.id),
  currentStockUnits: integer("current_stock_units").notNull(),
  minimumStockLevel: integer("minimum_stock_level").notNull(),
  stockStatus: text("stock_status").notNull(),
  daysSinceLastOrder: integer("days_since_last_order"),
  lastUpdated: date("last_updated"),
  inventoryFlag: text("inventory_flag"),
});

// 7. Route Optimization (Derived for the Map view)
export const routes = pgTable("routes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  coverage: text("coverage").notNull(),
  avgTime: integer("avg_time").notNull(),
  onTimeRate: decimal("on_time_rate").notNull(),
  deliveriesCount: integer("deliveries_count").notNull(),
  fuelCostLevel: text("fuel_cost_level").notNull(),
  bestTimeWindow: text("best_time_window").notNull(),
});

// Schemas
export const insertProductSchema = createInsertSchema(products);
export const insertRetailerSchema = createInsertSchema(retailers);
export const insertOrderSchema = createInsertSchema(orders);
export const insertOrderItemSchema = createInsertSchema(orderItems);
export const insertDeliverySchema = createInsertSchema(deliveries);
export const insertInventorySchema = createInsertSchema(inventory);
export const insertRouteSchema = createInsertSchema(routes).omit({ id: true });

// Types
export type Product = typeof products.$inferSelect;
export type Retailer = typeof retailers.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type Delivery = typeof deliveries.$inferSelect;
export type Inventory = typeof inventory.$inferSelect;
export type Route = typeof routes.$inferSelect;
export type InsertRoute = z.infer<typeof insertRouteSchema>;
