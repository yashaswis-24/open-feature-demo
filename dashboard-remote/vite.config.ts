import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "dashboard_remote",
      filename: "remoteEntry.js",
      exposes: { "./Dashboard": "./src/Dashboard.tsx" },
      // The remote requires the versions supplied by the host.
      shared: {
        react: { singleton: true, requiredVersion: "19.3.1" },
        "react-dom": { singleton: true, requiredVersion: "19.3.1" },
        "@lendistry/openfeature": { singleton: true, requiredVersion: "0.1.4" },
      },
    }),
  ],
  server: { host: "0.0.0.0", port: 3001, strictPort: true },
  preview: { host: "0.0.0.0", port: 3001, strictPort: true },
  build: { target: "esnext", minify: false, cssCodeSplit: false },
});
