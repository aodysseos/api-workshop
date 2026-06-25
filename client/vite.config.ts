import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The frontend runs on :5173 and talks to the API on :4000.
// We proxy any request starting with /api to the backend so the browser
// doesn't run into CORS issues and the client code can just call "/api/...".
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:4000",
    },
  },
});
