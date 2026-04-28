import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";
import pkg from "./package.json";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    lib: {
      entry: "src/main.tsx",
      name: "FormIdentitasWidget",
      fileName: "form-identitas-widget",
      formats: ["iife", "es", "umd"],
    },
  },
  plugins: [
    tailwindcss(),
    react(),
    {
      name: "generate-version",
      closeBundle() {
        const versionData = {
          version: pkg.version,
        };

        fs.writeFileSync(
          path.resolve(__dirname, "dist/version.json"),
          JSON.stringify(versionData, null, 2),
        );
      },
    },
  ],
});
