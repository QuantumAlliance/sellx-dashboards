import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
    host:"0.0.0.0",
    port: 8080,
  },
  // nginx proxies sellx.no to `vite preview`; Vite 6+ rejects unlisted hosts.
  preview: {
    allowedHosts: ["sellx.no", "www.sellx.no", "admin.sellx.no"],
  },
});
