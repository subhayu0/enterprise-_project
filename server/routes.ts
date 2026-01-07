import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import fs from "fs";
import path from "path";

// Helper to parse CSV line
function parseCSVLine(line: string): string[] {
  return line.split(',').map(s => s.trim());
}

async function seedData() {
  console.log("Starting data seed...");
  
  // 1. Products
  try {
    const productsPath = path.join(process.cwd(), "attached_assets", "confectionery_products_cleaned_1767713972270.csv");
    if (fs.existsSync(productsPath)) {
      const content = fs.readFileSync(productsPath, "utf-8");
      const lines = content.split('\n').filter(l => l.trim());
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCSVLine(lines[i]);
        if (cols.length < 12) continue;
        await storage.insertProduct({
          id: parseInt(cols[0]),
          category: cols[1],
          brand: cols[2],
          productType: cols[3],
          productName: cols[4],
          mrp: cols[5],
          wholesalePrice: cols[6],
          weightGrams: cols[7],
          shelfLifeDays: parseInt(cols[8]),
          unitsPerCarton: parseInt(cols[9]),
          popularityScore: cols[10],
          isImported: cols[11].toLowerCase() === 'true',
        });
      }
      console.log("Products seeded.");
    }
  } catch (e) { console.error("Error seeding products:", e); }

  // 2. Retailers
  try {
    const retailersPath = path.join(process.cwd(), "attached_assets", "retail_outlets_cleaned_1767713972275.csv");
    if (fs.existsSync(retailersPath)) {
      const content = fs.readFileSync(retailersPath, "utf-8");
      const lines = content.split('\n').filter(l => l.trim());
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCSVLine(lines[i]);
        if (cols.length < 13) continue;
        await storage.insertRetailer({
          id: parseInt(cols[0]),
          name: cols[1],
          type: cols[2],
          zone: cols[3],
          locality: cols[4],
          creditLimit: cols[5],
          paymentTerms: cols[6],
          monthlyPotential: cols[7],
          orderFrequency: cols[8],
          operatingHours: cols[9],
          dailyCustomers: parseInt(cols[10]),
          establishedDate: cols[11],
          isActive: cols[12].toLowerCase() === 'true',
        });
      }
      console.log("Retailers seeded.");
    }
  } catch (e) { console.error("Error seeding retailers:", e); }

  // 3. Orders
  try {
    const ordersPath = path.join(process.cwd(), "attached_assets", "distribution_orders_cleaned_1767713972275.csv");
    if (fs.existsSync(ordersPath)) {
      const content = fs.readFileSync(ordersPath, "utf-8");
      const lines = content.split('\n').filter(l => l.trim());
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCSVLine(lines[i]);
        if (cols.length < 11) continue;
        await storage.insertOrder({
          id: parseInt(cols[0]),
          retailerId: parseInt(cols[1]),
          orderDate: cols[2],
          deliveryDate: cols[3] === 'NA' ? null : new Date(cols[3]),
          status: cols[4],
          paymentStatus: cols[5],
          numItems: parseInt(cols[6]),
          subtotal: cols[7],
          discountPercent: cols[8],
          finalAmount: cols[9],
          paymentMethod: cols[10],
        });
      }
      console.log("Orders seeded.");
    }
  } catch (e) { console.error("Error seeding orders:", e); }

  // 4. Order Items
  try {
    const orderItemsPath = path.join(process.cwd(), "attached_assets", "order_items_detail_cleaned_1767713972275.csv");
    if (fs.existsSync(orderItemsPath)) {
      const content = fs.readFileSync(orderItemsPath, "utf-8");
      const lines = content.split('\n').filter(l => l.trim());
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCSVLine(lines[i]);
        if (cols.length < 8) continue;
        await storage.insertOrderItem({
          orderId: parseInt(cols[0]),
          productId: parseInt(cols[1]),
          quantityCartons: parseInt(cols[2]),
          unitsPerCarton: parseInt(cols[3]),
          totalUnits: parseInt(cols[4]),
          unitPrice: cols[5],
          itemTotal: cols[6],
          rowOrderValue: cols[7],
        });
      }
      console.log("Order items seeded.");
    }
  } catch (e) { console.error("Error seeding order items:", e); }

  // 5. Deliveries
  try {
    const deliveriesPath = path.join(process.cwd(), "attached_assets", "delivery_performance_cleaned_1767713972275.csv");
    if (fs.existsSync(deliveriesPath)) {
      const content = fs.readFileSync(deliveriesPath, "utf-8");
      const lines = content.split('\n').filter(l => l.trim());
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCSVLine(lines[i]);
        if (cols.length < 18) continue;
        await storage.insertDelivery({
          deliveryDays: parseInt(cols[0]),
          orderId: parseInt(cols[1]),
          retailerId: parseInt(cols[2]),
          route: cols[3],
          deliveryPerson: cols[4],
          vehicle: cols[5],
          deliveryDate: new Date(cols[6]),
          departureTime: cols[7] === 'NA' ? null : new Date(cols[7]),
          arrivalTime: cols[8] === 'NA' ? null : new Date(cols[8]),
          travelTimeMinutes: parseInt(cols[9]),
          unloadingTimeMinutes: parseInt(cols[10]),
          totalTimeMinutes: parseInt(cols[11]),
          distanceKm: cols[12],
          fuelCost: cols[13],
          onTimeDelivery: cols[14].toLowerCase() === 'true',
          deliveryRating: cols[15],
          issues: cols[16] === 'NA' ? null : cols[16],
          deliveryStatus: cols[17],
        });
      }
      console.log("Deliveries seeded.");
    }
  } catch (e) { console.error("Error seeding deliveries:", e); }

  // 6. Inventory
  try {
    const inventoryPath = path.join(process.cwd(), "attached_assets", "retailer_inventory_cleaned_1767713972275.csv");
    if (fs.existsSync(inventoryPath)) {
      const content = fs.readFileSync(inventoryPath, "utf-8");
      const lines = content.split('\n').filter(l => l.trim());
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCSVLine(lines[i]);
        if (cols.length < 9) continue;
        await storage.insertInventory({
          id: parseInt(cols[0]),
          retailerId: parseInt(cols[1]),
          productId: parseInt(cols[2]),
          currentStockUnits: parseInt(cols[3]),
          minimumStockLevel: parseInt(cols[4]),
          stockStatus: cols[5],
          daysSinceLastOrder: parseInt(cols[6]),
          lastUpdated: cols[7],
          inventoryFlag: cols[8],
        });
      }
      console.log("Inventory seeded.");
    }
  } catch (e) { console.error("Error seeding inventory:", e); }

  // 7. Route Optimization Data (Based on README)
  try {
    const routeData = [
      { name: "Route A", coverage: "Thamel, New Road, Asan", avgTime: 96, onTimeRate: "0.65", deliveriesCount: 2472, fuelCostLevel: "Medium", bestTimeWindow: "7-10 AM" },
      { name: "Route B", coverage: "Chabahil, Boudha, Jorpati", avgTime: 111, onTimeRate: "0.61", deliveriesCount: 2890, fuelCostLevel: "High", bestTimeWindow: "10-12 PM" },
      { name: "Route C", coverage: "Kalanki, Kalimati, Balkhu", avgTime: 110, onTimeRate: "0.60", deliveriesCount: 3242, fuelCostLevel: "Medium", bestTimeWindow: "7-10 AM" },
      { name: "Route D", coverage: "Patan, Jawalakhel", avgTime: 112, onTimeRate: "0.58", deliveriesCount: 2892, fuelCostLevel: "Medium", bestTimeWindow: "2-5 PM" },
      { name: "Route E", coverage: "Bhaktapur, Thimi", avgTime: 126, onTimeRate: "0.55", deliveriesCount: 2945, fuelCostLevel: "Very High", bestTimeWindow: "2-5 PM" },
      { name: "Route F", coverage: "Sanepa, Jhamsikhel", avgTime: 129, onTimeRate: "0.52", deliveriesCount: 3391, fuelCostLevel: "High", bestTimeWindow: "2-5 PM" },
    ];
    for (const route of routeData) {
      await storage.insertRoute(route);
    }
    console.log("Routes seeded.");
  } catch (e) { console.error("Error seeding routes:", e); }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.products.list.path, async (req, res) => {
    const data = await storage.getProducts();
    res.json(data);
  });
  
  app.get(api.products.get.path, async (req, res) => {
    const data = await storage.getProduct(Number(req.params.id));
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.get(api.retailers.list.path, async (req, res) => {
    const data = await storage.getRetailers();
    res.json(data);
  });

  app.get(api.retailers.get.path, async (req, res) => {
    const data = await storage.getRetailer(Number(req.params.id));
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.get(api.orders.list.path, async (req, res) => {
    const data = await storage.getOrders();
    res.json(data);
  });

  app.get(api.orders.get.path, async (req, res) => {
    const data = await storage.getOrder(Number(req.params.id));
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.get(api.orders.getItems.path, async (req, res) => {
    const data = await storage.getOrderItems(Number(req.params.id));
    res.json(data);
  });

  app.get(api.deliveries.list.path, async (req, res) => {
    const data = await storage.getDeliveries();
    res.json(data);
  });

  app.get(api.inventory.list.path, async (req, res) => {
    const data = await storage.getInventory();
    res.json(data);
  });

  app.get(api.routes.list.path, async (req, res) => {
    const data = await storage.getRoutes();
    res.json(data);
  });

  app.get(api.stats.summary.path, async (req, res) => {
    const data = await storage.getStats();
    res.json(data);
  });

  seedData();

  return httpServer;
}
