import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// ttps://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/todo-list/",
});
