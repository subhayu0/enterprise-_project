# Design Guidelines: Kathmandu Valley Confectionery Delivery Dashboard

## Design Approach

**System-Based Design**: Drawing from Carbon Design System and modern SaaS dashboards (Linear, Asana Analytics) for data-dense, utility-focused interface. Prioritizing scannable metrics, clear data hierarchy, and efficient information architecture.

**Core Principle**: Function-first dashboard design with professional polish, optimized for quick decision-making and route monitoring.

---

## Layout Architecture

**Spacing System**: Tailwind units of 2, 3, 4, 6, 8 for consistent rhythm (p-4, gap-6, m-8)

**Dashboard Structure**:
- Fixed top navigation bar (h-16)
- Left sidebar navigation (w-64, collapsible to w-16 on mobile)
- Main content area with dynamic grid layout
- No traditional hero section - immediate data display

**Grid Layouts**:
- Metrics cards: 4-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Main content: 2-column split (map 60% + details 40%)
- Route list: Single column with expandable rows
- Bottom analytics: 3-column grid for comparative metrics

---

## Typography Hierarchy

**Font Family**: Inter (primary), IBM Plex Mono (data/metrics)

**Type Scale**:
- Dashboard title: text-2xl font-semibold (32px)
- Section headers: text-lg font-semibold (18px)
- Metric labels: text-sm font-medium uppercase tracking-wide (14px)
- Metric values: text-3xl font-bold using IBM Plex Mono (30px)
- Body text: text-sm (14px)
- Data tables: text-xs font-mono (12px)

---

## Component Library

**Top Navigation Bar**:
- Company logo/branding (left)
- Dashboard title "Kathmandu Valley Distribution"
- Date range selector
- Real-time status indicator (Live/Last updated)
- User profile dropdown (right)

**Sidebar Navigation**:
- Dashboard overview (icon + label)
- Active routes
- Route history
- Fleet management
- Analytics & reports
- Settings
- Collapsible menu on mobile

**KPI Metric Cards** (4 cards):
1. Total deliveries today (number + percentage change)
2. Average delivery time (duration + trend indicator)
3. Routes completed (fraction + progress bar)
4. Fuel efficiency (metric + comparison to average)

Each card: Rounded corners (rounded-lg), icon at top-left, large metric value, small trend indicator

**Interactive Map Section**:
- Full-height within content area (min-h-[600px])
- Floating controls overlay (top-right): Zoom controls, layer toggles, legend
- Route overlays with color-coded paths
- Delivery point markers (numbered pins)
- Traffic layer toggle
- Current driver locations (live markers)

**Route Details Panel** (adjacent to map):
- Active route selector dropdown
- Route timeline with checkpoints
- Estimated vs actual time comparisons
- Driver information card
- Delivery status list (completed/pending/delayed)
- Optimization suggestions callout box

**Analytics Dashboard** (below map):
- Time-series chart: Delivery performance over last 7 days
- Bar chart: Routes by neighborhood efficiency
- Pie chart: Delivery status distribution
- Comparison table: Driver performance metrics

**Data Tables**:
- Zebra striping for rows
- Sortable column headers (with sort indicators)
- Fixed header on scroll
- Action buttons (view/edit) per row
- Expandable rows for detailed route info

**Status Indicators**:
- Dot badges: Completed (green), In Progress (blue), Delayed (amber), Failed (red)
- Progress bars for route completion percentages
- Live pulse animation for active deliveries

---

## Images Section

**No large hero image** - Dashboard design prioritizes immediate data visibility.

**Map Integration**: 
- Interactive map (use Mapbox/Google Maps) as primary visual element
- Custom markers showing delivery points and vehicle locations
- Route path overlays in distinct routing colors

**Icons Throughout**:
- Use Heroicons via CDN for consistent icon system
- Dashboard metrics: truck-icon, clock-icon, chart-bar-icon, fire-icon (efficiency)
- Navigation: home, map, clock-reverse, truck, chart-pie, cog
- Status indicators: check-circle, arrow-path, exclamation-triangle, x-circle

**Driver Profile Images** (small):
- Circular avatars (w-10 h-10) in route details
- Placeholder for driver photos in fleet management

---

## Interaction Patterns

**Dashboard Loading**: Skeleton screens for metric cards and map while data loads

**Real-time Updates**: Subtle fade-in animation for metric value changes, pulsing indicator for live tracking

**Map Interactions**: 
- Click markers for delivery details popup
- Hover routes for full route information
- Drag to pan, scroll to zoom

**Responsive Behavior**:
- Desktop (lg): Full multi-column dashboard layout
- Tablet (md): Stack map above details panel, 2-column metrics
- Mobile: Single column, collapsible sidebar, simplified map controls, swipeable route cards

**Data Visualization**: Use Chart.js or similar library for performance charts with subtle animations on load

---

## Accessibility & Data Density

- High contrast for text on data visualizations
- Keyboard navigation for all interactive elements
- ARIA labels for map markers and chart data points
- Screen reader friendly status announcements
- Sufficient spacing between clickable elements (min 44px touch targets)
- Color-blind friendly palette for route differentiation (use patterns + colors)

**Information Architecture**: Dense but organized - maximum data visibility without overwhelming, clear visual separation between sections using subtle borders and background variations.