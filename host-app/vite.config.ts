import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "host_app",
      remotes: {
        dashboard_remote: "http://localhost:3001/assets/remoteEntry.js",
        loan_remote: "http://localhost:3002/assets/remoteEntry.js",
      },
      // Set host-provided versions explicitly. This avoids asking Node/Vite
      // to resolve @lendistry/openfeature/package.json through its exports map.
      shared: {
        react: { singleton: true, version: "19.3.1" },
        "react-dom": { singleton: true, version: "19.3.1" },
        "@lendistry/openfeature": { singleton: true, version: "0.1.4" },
      },
    }),
  ],
  server: { host: "0.0.0.0", port: 3000, strictPort: true },
  preview: { host: "0.0.0.0", port: 3000, strictPort: true },
  build: { target: "esnext", minify: false, cssCodeSplit: false },
});
