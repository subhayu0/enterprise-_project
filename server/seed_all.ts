import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { storage } from "./storage";

async function seedData() {
  const assetsDir = path.resolve(process.cwd(), "attached_assets");
  
  const isValidDate = (d: any) => d instanceof Date && !isNaN(d.getTime());

  // 1. Seed Products
  console.log("Seeding products...");
  const productsContent = fs.readFileSync(path.join(assetsDir, "confectionery_products_cleaned_1767713972270.csv"), "utf-8");
  const productRecords = parse(productsContent, { columns: true, skip_empty_lines: true });
  for (const r of productRecords) {
    await storage.insertProduct({
      id: parseInt(r.product_id),
      category: r.category,
      brand: r.brand,
      productType: r.product_type,
      productName: r.product_name,
      mrp: r.mrp_npr,
      wholesalePrice: r.wholesale_price_npr,
      weightGrams: r.weight_grams,
      shelfLifeDays: parseInt(r.shelf_life_days),
      unitsPerCarton: parseInt(r.units_per_carton),
      popularityScore: r.popularity_score,
      isImported: r.is_imported.toLowerCase() === 'true',
      unitCost: (Number(r.wholesale_price_npr) * 0.7).toString(),
    });
  }

  // 2. Seed Retailers
  console.log("Seeding retailers...");
  const retailersContent = fs.readFileSync(path.join(assetsDir, "retail_outlets_cleaned_1767713972275.csv"), "utf-8");
  const retailerRecords = parse(retailersContent, { columns: true, skip_empty_lines: true });
  for (const r of retailerRecords) {
    const estDate = r.established_date ? new Date(r.established_date) : null;
    await storage.insertRetailer({
      id: parseInt(r.retailer_id),
      name: r.retailer_name,
      type: r.retailer_type,
      zone: r.zone,
      locality: r.locality,
      creditLimit: r.credit_limit_npr,
      paymentTerms: r.payment_terms,
      monthlyPotential: r.monthly_potential_npr,
      orderFrequency: r.order_frequency,
      operatingHours: r.operating_hours,
      dailyCustomers: parseInt(r.daily_customers),
      establishedDate: isValidDate(estDate) ? estDate : null,
      isActive: r.is_active.toLowerCase() === 'true',
    });
  }

  // 3. Seed Orders
  console.log("Seeding orders...");
  const ordersContent = fs.readFileSync(path.join(assetsDir, "distribution_orders_cleaned_1767713972275.csv"), "utf-8");
  const orderRecords = parse(ordersContent, { columns: true, skip_empty_lines: true });
  for (const r of orderRecords) {
    const oDate = new Date(r.order_date);
    const dDate = r.delivery_date ? new Date(r.delivery_date) : null;
    await storage.insertOrder({
      id: parseInt(r.order_id),
      retailerId: parseInt(r.retailer_id),
      orderDate: isValidDate(oDate) ? oDate : new Date(),
      deliveryDate: isValidDate(dDate) ? dDate : null,
      status: r.order_status,
      paymentStatus: r.payment_status,
      numItems: parseInt(r.num_items),
      subtotal: r.subtotal_npr,
      discountPercent: r.discount_percent,
      finalAmount: r.final_amount_npr,
      paymentMethod: r.payment_method,
    });
  }

  // 4. Seed Inventory
  console.log("Seeding inventory...");
  const inventoryContent = fs.readFileSync(path.join(assetsDir, "retailer_inventory_cleaned_1767713972275.csv"), "utf-8");
  const inventoryRecords = parse(inventoryContent, { columns: true, skip_empty_lines: true });
  for (const r of inventoryRecords) {
    const lastUpdate = r.last_updated ? new Date(r.last_updated) : null;
    await storage.insertInventory({
      id: parseInt(r.inventory_id),
      retailerId: parseInt(r.retailer_id),
      productId: parseInt(r.product_id),
      currentStockUnits: parseInt(r.current_stock_units),
      minimumStockLevel: parseInt(r.minimum_stock_level),
      stockStatus: r.stock_status,
      daysSinceLastOrder: parseInt(r.days_since_last_order),
      lastUpdated: isValidDate(lastUpdate) ? lastUpdate : null,
      inventoryFlag: r.inventory_flag,
    });
  }

  // 5. Seed Deliveries
  console.log("Seeding deliveries...");
  const deliveriesContent = fs.readFileSync(path.join(assetsDir, "delivery_performance_cleaned_1767713972275.csv"), "utf-8");
  const deliveryRecords = parse(deliveriesContent, { columns: true, skip_empty_lines: true });
  for (const r of deliveryRecords) {
    const delDate = new Date(r.delivery_date);
    await storage.insertDelivery({
      orderId: parseInt(r.order_id),
      retailerId: parseInt(r.retailer_id),
      route: r.route,
      deliveryPerson: r.delivery_person,
      vehicle: r.vehicle,
      deliveryDate: isValidDate(delDate) ? delDate : new Date(),
      travelTimeMinutes: parseInt(r.travel_time_minutes),
      totalTimeMinutes: parseInt(r.total_time_minutes),
      onTimeDelivery: r.on_time_delivery.toLowerCase() === 'true',
      deliveryRating: r.delivery_rating,
    });
  }

  console.log("All data seeded successfully.");
}

seedData().catch(console.error);
