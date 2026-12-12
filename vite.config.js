import os from 'node:os';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function getLocalNetworkIp() {
  const nets = os.networkInterfaces();
  // Prefer Wi-Fi / private 192.168.x.x or 10.x.x.x LAN addresses
  const candidates = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        candidates.push({ name, address: net.address });
      }
    }
  }
  const wifi = candidates.find((c) => /wi-fi|wlan/i.test(c.name));
  if (wifi) return wifi.address;
  const privateNet = candidates.find((c) =>
    /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(c.address)
  );
  return privateNet?.address || candidates[0]?.address || null;
}

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5175,
  },
  define: {
    __LAN_IP__: JSON.stringify(getLocalNetworkIp()),
  },
});
