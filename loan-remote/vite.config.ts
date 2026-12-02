import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "loan_remote",
      filename: "remoteEntry.js",
      exposes: { "./Loan": "./src/Loan.tsx" },
      // The remote requires the versions supplied by the host.
      shared: {
        react: { singleton: true, requiredVersion: "19.3.1" },
        "react-dom": { singleton: true, requiredVersion: "19.3.1" },
        "@lendistry/openfeature": { singleton: true, requiredVersion: "0.1.4" },
      },
    }),
  ],
  server: { host: "0.0.0.0", port: 3002, strictPort: true },
  preview: { host: "0.0.0.0", port: 3002, strictPort: true },
  build: { target: "esnext", minify: false, cssCodeSplit: false },
});
