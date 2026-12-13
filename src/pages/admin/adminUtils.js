export function formatCurrency(amount) {
  const numeric = Number(amount) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(numeric);
}

export function getOrderStatusBadgeClass(status) {
  switch (status) {
    case 'Delivered':
      return 'status-badge status-badge--success';
    case 'Shipped':
      return 'status-badge status-badge--info';
    case 'Processing':
      return 'status-badge status-badge--neutral';
    case 'Pending':
      return 'status-badge status-badge--warning';
    case 'Cancelled':
      return 'status-badge status-badge--danger';
    default:
      return 'status-badge status-badge--neutral';
  }
}

export function getStockBadgeClass(stock) {
  if (stock <= 0) return 'status-badge status-badge--danger';
  if (stock <= 7) return 'status-badge status-badge--warning';
  return 'status-badge status-badge--success';
}

export const FALLBACK_PRODUCT_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><rect width='120' height='120' fill='%23f4f6f8'/><text x='50%25' y='52%25' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-family='sans-serif' font-size='14' font-weight='700'>volt.</text></svg>";
