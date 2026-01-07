# Confectionery Distribution Dataset - Kathmandu Valley

## 📦 Dataset Overview

A comprehensive B2B distribution dataset for **confectionery suppliers** in Kathmandu Valley, covering **chocolates, chips, biscuits, candies, and wafers**. Designed to help suppliers **optimize distribution networks**, improve delivery efficiency, and enhance retailer relationships.

---

## 📁 Files Included

1. **confectionery_products.csv** (150 products)
   - Complete product catalog
   - Wholesale and MRP pricing
   - Shelf life, packaging details
   - Popularity scores

2. **retail_outlets.csv** (497 retailers)
   - 7 retailer types across Kathmandu Valley
   - Credit limits and payment terms
   - Monthly potential and order frequency
   - Location and zone information

3. **distribution_orders.csv** (18,049 orders)
   - 6 months of B2B orders
   - Order status and payment tracking
   - Discount patterns
   - NPR 1.58 billion in revenue

4. **order_items_detail.csv** (200,000+ line items)
   - Product-level order details
   - Quantities in cartons and units
   - Wholesale pricing and totals

5. **delivery_performance.csv** (17,832 deliveries)
   - Route-wise delivery data
   - On-time performance metrics
   - Fuel costs and travel times
   - Delivery ratings and issues

6. **retailer_inventory.csv** (29,844 records)
   - Current stock at each retailer
   - Stock status (Low/Medium/Good)
   - Days since last order
   - Reorder triggers

---

## 🎯 Dataset Highlights

### Distribution Network
- **Total Retailers**: 497 active outlets
- **Coverage**: 7 zones in Kathmandu Valley
- **Retailer Mix**: Supermarkets (13%), Convenience Stores (26%), General Stores (27%)
- **Active Rate**: 95% (471 active retailers)

### Product Catalog
- **Total SKUs**: 150 products
- **Categories**: Chocolates, Chips, Biscuits, Candies, Wafers
- **Price Range**: NPR 4-499 (MRP), NPR 3-400 (Wholesale)
- **Average Margin**: 22.6%
- **Top Brands**: Dairy Milk, Lays, Parle-G, Kurkure, Oreo

### Order Metrics
- **Total Orders**: 18,049 over 6 months
- **Total Revenue**: NPR 1.58 billion
- **Average Order**: NPR 87,446
- **Order Fulfillment**: 98.8% delivered
- **Payment Collection**: 82% paid, 12% overdue

### Delivery Performance
- **Total Deliveries**: 17,832
- **On-Time Rate**: 59.2%
- **Average Delivery Time**: 115 minutes
- **Delivery Rating**: 4.09/5.0
- **Issue Rate**: 10.1%

---

## 🚀 Quick Start for Suppliers

### 1. Route Optimization

```python
import pandas as pd

# Load data
deliveries = pd.read_csv('delivery_performance.csv')
retailers = pd.read_csv('retail_outlets.csv')
orders = pd.read_csv('distribution_orders.csv')

# Analyze route efficiency
route_performance = deliveries.groupby('route').agg({
    'total_time_minutes': ['mean', 'std'],
    'on_time_delivery': 'mean',
    'delivery_rating': 'mean',
    'fuel_cost_npr': 'sum',
    'delivery_id': 'count'
})

print("Route Performance Summary:")
print(route_performance)

# Identify inefficient routes
inefficient_routes = route_performance[
    route_performance['on_time_delivery']['mean'] < 0.60
]
print(f"\nRoutes needing optimization: {len(inefficient_routes)}")
```

**Key Insights**:
- Route A (Central Kathmandu): Fastest - 96 min average
- Route F (Lalitpur): Slowest - 129 min average
- 41% of deliveries are delayed
- Focus on congestion-prone routes

### 2. Retailer Segmentation

```python
# Calculate retailer value
retailer_value = orders.groupby('retailer_id').agg({
    'order_id': 'count',
    'final_amount_npr': 'sum',
    'payment_status': lambda x: (x == 'Paid').mean()
}).reset_index()

retailer_value.columns = ['retailer_id', 'order_count', 'total_revenue', 'payment_rate']

# Merge with retailer info
retailer_analysis = retailer_value.merge(retailers, on='retailer_id')

# ABC Classification
retailer_analysis = retailer_analysis.sort_values('total_revenue', ascending=False)
retailer_analysis['cumulative_revenue'] = retailer_analysis['total_revenue'].cumsum()
total_revenue = retailer_analysis['total_revenue'].sum()
retailer_analysis['revenue_percentage'] = retailer_analysis['cumulative_revenue'] / total_revenue

# Classify
retailer_analysis['segment'] = 'C'  # Default
retailer_analysis.loc[retailer_analysis['revenue_percentage'] <= 0.80, 'segment'] = 'A'
retailer_analysis.loc[(retailer_analysis['revenue_percentage'] > 0.80) & 
                     (retailer_analysis['revenue_percentage'] <= 0.95), 'segment'] = 'B'

print("\nRetailer Segmentation:")
print(retailer_analysis.groupby('segment').agg({
    'retailer_id': 'count',
    'total_revenue': 'sum'
}))
```

**Segment Strategies**:
- **A-Retailers (20%)**: 80% revenue - Priority service, dedicated account managers
- **B-Retailers (15%)**: 15% revenue - Regular visits, growth potential
- **C-Retailers (65%)**: 5% revenue - Efficient service, consolidate orders

### 3. Inventory Optimization

```python
inventory = pd.read_csv('retailer_inventory.csv')
products = pd.read_csv('confectionery_products.csv')
order_items = pd.read_csv('order_items_detail.csv')

# Calculate product velocity
product_sales = order_items.groupby('product_id').agg({
    'total_units': 'sum',
    'order_id': 'nunique'
}).reset_index()

product_sales.columns = ['product_id', 'total_units_sold', 'orders_count']

# Merge with product info
product_performance = product_sales.merge(products, on='product_id')

# Calculate days of inventory
avg_daily_sales = product_performance['total_units_sold'] / 180  # 6 months

# Check stock at retailers
low_stock_alerts = inventory[inventory['stock_status'] == 'Low Stock']

print(f"\nLow Stock Alerts: {len(low_stock_alerts)} instances")
print("\nTop 10 Fast-Moving Products:")
print(product_performance.nlargest(10, 'total_units_sold')[
    ['product_name', 'total_units_sold', 'orders_count']
])
```

---

## 📊 Market Segmentation

### By Retailer Type

**Supermarkets (13% - 65 outlets)**
- **Order Value**: NPR 10,000-20,000
- **Frequency**: Daily/Alternate Day
- **Credit**: NPR 100K-500K
- **Strategy**: Full product range, priority restocking
- **Payment**: 15-30 day terms

**Convenience Stores (26% - 129 outlets)**
- **Order Value**: NPR 2,000-8,000
- **Frequency**: Alternate Day/Weekly
- **Credit**: NPR 50K-150K
- **Strategy**: Popular SKUs, impulse items
- **Payment**: 7-15 day terms

**General Stores (27% - 136 outlets)**
- **Order Value**: NPR 1,000-5,000
- **Frequency**: Weekly
- **Credit**: NPR 20K-80K
- **Strategy**: Basic range, value packs
- **Payment**: Cash/7-day terms

**School Canteens (10% - 48 outlets)**
- **Order Value**: NPR 3,000-10,000
- **Frequency**: Weekly
- **Credit**: NPR 50K-150K
- **Strategy**: Kids' favorites, bulk packs
- **Payment**: 15-day terms
- **Peak Season**: Academic year (March-December)

### By Zone

**Kathmandu Central (71 outlets)**
- High footfall, premium pricing
- Dense market, frequent deliveries
- Traffic congestion challenges
- Best route: Morning deliveries (7-9 AM)

**Bhaktapur (71 outlets)**
- Traditional retailers
- Lower order values
- Longer delivery times
- Strategy: Consolidate weekly deliveries

**Lalitpur/Patan (71 outlets)**
- Mix of modern and traditional
- Growing market
- Good payment discipline
- Strategy: Targeted growth area

---

## 📦 Product Performance

### Top 10 Best-Selling Products

1. **Lays Mini** - 375,696 units (NPR 17.3M revenue)
2. **Lays Party Pack** - 331,200 units (NPR 30.5M)
3. **Parle-G Family Pack** - 322,176 units (NPR 1.6M)
4. **Dairy Milk Mini Pack** - 303,840 units (NPR 14.3M)
5. **Britannia Small Pack** - 287,856 units (NPR 31.1M)
6. **Kurkure Medium** - 286,848 units (NPR 13.8M)
7. **Krackjack Large Pack** - 276,624 units (NPR 1.4M)
8. **Krackjack Family Pack** - 274,848 units (NPR 28.9M)
9. **Toblerone Mini Pack** - 266,064 units (NPR 7.2M)
10. **Dairy Milk Bar** - High margin, premium positioning

### Product Category Insights

**Chocolates (30 products)**
- **Margin**: 20-25%
- **Shelf Life**: 6-12 months
- **Peak Season**: Festivals, winter
- **Top Brands**: Dairy Milk, Kit Kat, Snickers
- **Challenge**: Temperature-sensitive

**Chips (30 products)**
- **Margin**: 22-28%
- **Shelf Life**: 4-8 months
- **Peak Season**: Year-round
- **Top Brands**: Lays, Kurkure, Pringles
- **Challenge**: Fragile, requires careful handling

**Biscuits (30 products)**
- **Margin**: 18-22%
- **Shelf Life**: 8-18 months
- **Peak Season**: Tea time, breakfast
- **Top Brands**: Parle-G, Good Day, Oreo
- **Challenge**: High competition, price-sensitive

**Candies (30 products)**
- **Margin**: 25-30%
- **Shelf Life**: 8-18 months
- **Peak Season**: Children's events, festivals
- **Top Brands**: Mentos, Alpenliebe, Pulse
- **Challenge**: Low unit value, impulse purchase

---

## 🚚 Delivery Optimization

### Route Analysis

| Route | Coverage | Avg Time | On-Time % | Deliveries | Fuel Cost |
|-------|----------|----------|-----------|------------|-----------|
| **Route A** | Thamel, New Road, Asan | 96 min | 65% | 2,472 | Medium |
| **Route B** | Chabahil, Boudha, Jorpati | 111 min | 61% | 2,890 | High |
| **Route C** | Kalanki, Kalimati, Balkhu | 110 min | 60% | 3,242 | Medium |
| **Route D** | Patan, Jawalakhel | 112 min | 58% | 2,892 | Medium |
| **Route E** | Bhaktapur, Thimi | 126 min | 55% | 2,945 | Very High |
| **Route F** | Sanepa, Jhamsikhel | 129 min | 52% | 3,391 | High |

### Optimization Strategies

**Time-Based Routing**:
- **Morning (7-10 AM)**: Central Kathmandu (less traffic)
- **Mid-Morning (10-12 PM)**: East Kathmandu
- **Afternoon (2-5 PM)**: Bhaktapur, Lalitpur
- **Evening (5-7 PM)**: Avoid - traffic congestion

**Load Optimization**:
- Group orders by zone and route
- Prioritize high-value retailers
- Batch small orders from same area
- Use appropriate vehicle size

**Issue Prevention**:
```python
# Analyze delivery issues
issues_by_type = deliveries[deliveries['issues'].notna()]['issues'].value_counts()

print("\nCommon Delivery Issues:")
print(issues_by_type)

# Solutions:
# - Damaged Goods: Better packaging, driver training
# - Incorrect Items: Double-check before dispatch
# - Late Delivery: Better route planning, traffic prediction
# - Payment Dispute: Clear invoicing, terms communication
# - Access Problem: Pre-call retailers, update contact info
```

---

## 💰 Financial Optimization

### Payment Collection

**Current Status**:
- Paid: 82.1% (NPR 1.3B)
- Overdue: 12.1% (NPR 191M)
- Pending: 5.8% (NPR 92M)

**Collection Strategies**:

```python
# Identify high-risk retailers
payment_analysis = orders.groupby('retailer_id').agg({
    'final_amount_npr': 'sum',
    'payment_status': lambda x: (x == 'Overdue').sum()
}).reset_index()

payment_analysis.columns = ['retailer_id', 'total_outstanding', 'overdue_count']

high_risk = payment_analysis[
    (payment_analysis['total_outstanding'] > 50000) &
    (payment_analysis['overdue_count'] > 2)
]

print(f"\nHigh Risk Retailers: {len(high_risk)}")
print("Action: Implement cash-on-delivery or advance payment")
```

**Payment Term Optimization**:
- **Cash Customers**: 5% discount incentive
- **7-Day Terms**: Standard for most retailers
- **15-Day Terms**: Established, reliable retailers
- **30-Day Terms**: Only for A-segment supermarkets

### Discount Structure

**Volume Discounts**:
- Orders > NPR 20,000: 5% discount
- Orders > NPR 10,000: 2% discount
- Regular customers: Additional 1-2%

**Early Payment Discounts**:
- Payment within 3 days: 2% discount
- Payment within 7 days: 1% discount

---

## 📈 Key Performance Indicators (KPIs)

### Distribution KPIs

**Order Fulfillment**:
- Order Completion Rate: 98.8%
- Average Order Processing: 1-2 days
- Target: >99% completion

**Delivery Efficiency**:
- On-Time Delivery: 59.2% (Target: 85%)
- Average Delivery Time: 115 min (Target: 90 min)
- Delivery Rating: 4.09/5.0 (Target: 4.5/5.0)
- Issue Rate: 10.1% (Target: <5%)

**Financial Performance**:
- Revenue: NPR 1.58B (6 months)
- Payment Collection: 82% (Target: 90%)
- Overdue Rate: 12% (Target: <5%)
- Average Margin: 22.6%

**Inventory Management**:
- Stock-Out Rate: Low
- Inventory Turnover: Calculate per product
- Dead Stock: Monitor slow-moving items

### Retailer Engagement

**Active Retailers**: 95% (Target: 98%)
**Average Order Frequency**: Varies by type
**Customer Satisfaction**: 4.09/5.0

---

## 🎯 Business Optimization Strategies

### 1. Route Optimization Model

```python
from scipy.optimize import linear_sum_assignment
import numpy as np

# Create distance/time matrix
routes = deliveries.groupby(['route', 'retailer_id']).agg({
    'total_time_minutes': 'mean'
}).reset_index()

# Optimize route assignments
# (Simplified example - real implementation would use VRP solver)

def optimize_routes(orders_today, max_per_route=30):
    """
    Optimize daily route planning
    """
    # Group retailers by zone
    # Assign to routes based on capacity and proximity
    # Minimize total delivery time
    pass

# Use OR-Tools or similar for actual implementation
```

### 2. Demand Forecasting

```python
from prophet import Prophet

# Prepare time series data
daily_orders = orders.groupby('order_date').agg({
    'final_amount_npr': 'sum',
    'order_id': 'count'
}).reset_index()

daily_orders.columns = ['ds', 'y_revenue', 'y_count']

# Forecast next 30 days
model = Prophet()
model.fit(daily_orders[['ds', 'y_revenue']])
future = model.make_future_dataframe(periods=30)
forecast = model.predict(future)

# Plan inventory and resources accordingly
```

### 3. Inventory Optimization

```python
def calculate_safety_stock(product_id):
    """
    Calculate optimal safety stock levels
    """
    # Get historical demand
    demand = order_items[order_items['product_id'] == product_id]['total_units']
    
    # Calculate variability
    avg_demand = demand.mean()
    std_demand = demand.std()
    
    # Safety stock = Z-score × Std Dev × √Lead Time
    z_score = 1.65  # 95% service level
    lead_time_days = 3
    
    safety_stock = z_score * std_demand * np.sqrt(lead_time_days)
    
    return int(safety_stock)

# Calculate for all products
products['safety_stock'] = products['product_id'].apply(calculate_safety_stock)
```

### 4. Retailer Credit Scoring

```python
def calculate_credit_score(retailer_id):
    """
    Score retailers for credit limit adjustment
    """
    retailer_orders = orders[orders['retailer_id'] == retailer_id]
    
    # Factors:
    # 1. Payment history (40%)
    payment_score = (retailer_orders['payment_status'] == 'Paid').mean() * 40
    
    # 2. Order regularity (20%)
    regularity_score = min(len(retailer_orders) / 50, 1) * 20
    
    # 3. Order value (20%)
    value_score = min(retailer_orders['final_amount_npr'].sum() / 500000, 1) * 20
    
    # 4. Tenure (20%)
    retailer = retailers[retailers['retailer_id'] == retailer_id].iloc[0]
    days_active = (datetime.now().date() - retailer['established_date']).days
    tenure_score = min(days_active / 365, 1) * 20
    
    total_score = payment_score + regularity_score + value_score + tenure_score
    
    return total_score

# Apply to all retailers
retailers['credit_score'] = retailers['retailer_id'].apply(calculate_credit_score)
```

---

## 💡 Action Plan for Suppliers

### Immediate Actions (Week 1-2)

✅ **Route Optimization**:
- Analyze current route efficiency
- Identify bottlenecks (Route E, F need attention)
- Implement time-based routing

✅ **Payment Collection**:
- Follow up on NPR 191M overdue payments
- Tighten credit terms for repeat offenders
- Implement early payment discounts

✅ **Stock-Out Prevention**:
- Check low-stock alerts
- Prioritize fast-moving SKUs (Lays, Dairy Milk, Parle-G)
- Set up automated reorder triggers

### Short-Term (Month 1-3)

📊 **Retailer Segmentation**:
- Complete ABC analysis
- Develop segment-specific strategies
- Assign account managers to A-retailers

📈 **Demand Forecasting**:
- Implement forecasting model
- Plan inventory for next quarter
- Optimize warehouse space

🚚 **Delivery Improvement**:
- Driver training program
- Vehicle maintenance schedule
- Real-time tracking system

### Long-Term (Month 3-12)

🎯 **Territory Expansion**:
- Identify underserved areas
- Recruit new retailers
- Expand product range

💻 **Technology Integration**:
- Implement order management system
- Mobile app for retailers
- Automated billing and invoicing

🤝 **Retailer Partnerships**:
- Merchandising support
- Joint promotions
- Retailer training programs

---

## 📊 Dashboard Metrics

### Daily Dashboard

```python
import plotly.graph_objects as go

# Create interactive dashboard
fig = go.Figure()

# Orders by status
fig.add_trace(go.Bar(
    name='Order Status',
    x=orders['order_status'].value_counts().index,
    y=orders['order_status'].value_counts().values
))

# Delivery performance
fig.add_trace(go.Scatter(
    name='Delivery Rating',
    x=deliveries['delivery_date'],
    y=deliveries['delivery_rating'].rolling(7).mean()
))

fig.show()
```

**Key Metrics to Track**:
- Orders received vs fulfilled (daily)
- On-time delivery percentage (daily)
- Payment collection (weekly)
- Stock-out incidents (real-time)
- Revenue vs target (daily/monthly)
- Route efficiency (weekly)

---

## 🌟 Success Metrics

### Distribution Excellence

**Target vs Current**:
- On-Time Delivery: 59% → **Target: 85%**
- Order Fulfillment: 99% → **Target: 99.5%**
- Payment Collection: 82% → **Target: 90%**
- Delivery Rating: 4.1/5.0 → **Target: 4.5/5.0**

### Financial Performance

**Revenue Growth**:
- Current: NPR 1.58B (6 months)
- Target: NPR 3.5B (annual)
- Growth opportunities: Territory expansion, new retailers

**Cost Optimization**:
- Reduce fuel costs by 15% (better routing)
- Reduce delivery issues by 50%
- Improve inventory turnover by 20%

---

**Perfect for:** Confectionery distributors, FMCG suppliers, logistics companies, and businesses optimizing B2B distribution networks in Kathmandu Valley!

**Enhance your distribution with data-driven decisions! 📦🚚📊**
