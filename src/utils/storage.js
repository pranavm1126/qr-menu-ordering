export function getMenuUrl() {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  const isLoopback = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  if (isLoopback && typeof __LAN_IP__ === 'string' && __LAN_IP__) {
    url.hostname = __LAN_IP__;
  }
  return url.toString();
}

export function formatCurrency(amount) {
  return `$${Number(amount || 0).toFixed(2)}`;
}
