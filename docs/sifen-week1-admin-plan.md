# Sifen — Admin Dashboard Plan & UI Design (Week 1 & Week 2)

## Scope & Responsibilities
- **Owner:** Sifen
- **Module:** Admin Dashboard (`volt.` Tech E-Commerce Storefront)
- **Pages:**
  1. `Dashboard` (`src/pages/admin/Dashboard.jsx`) — Store KPIs, revenue trend visualization, order status breakdown, recent orders, and low-stock alerts.
  2. `Products Management` (`src/pages/admin/ProductsManagement.jsx`) — Product catalog table, category/stock filters, search, add/edit product modal, stock updates, and product deletion.
  3. `Orders Management` (`src/pages/admin/OrdersManagement.jsx`) — Orders table, status tabs, search/sort, inline status updates, and order detail drawer.

## UI Design System (`volt.` Brand Alignment)
- **Primary Navy:** `#0D1520` (sidebar surface, dark headings, secondary dark buttons)
- **Electric Lime Accent:** `#C6F832` (primary CTA buttons, active indicator, `NEW` badge)
- **Surfaces:** `#FFFFFF` (cards/tables), `#F4F6F8` (app canvas), `#F8FAFC` (table headers & subtle panels)
- **Borders & Typography:** `#E2E8F0` borders, `#0D1520` primary text, `#64748B` muted text, tabular numerals for prices and metrics.

## `localStorage` Keys & Data Schema
- `volt_admin_products`: Array of product objects (`id`, `sku`, `name`, `category`, `price`, `stock`, `badge`, `featured`, `description`, `image`, `rating`, `updatedAt`)
- `volt_admin_orders`: Array of order objects (`id`, `customerName`, `customerEmail`, `shippingAddress`, `date`, `status`, `paymentMethod`, `items`, `subtotal`, `shippingFee`, `total`)
- `volt_users`: Array of customer/admin accounts (`id`, `name`, `email`, `role`, `joinedAt`, `status`)
