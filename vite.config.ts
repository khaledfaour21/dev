import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    tailwindcss({
      config: {
        content: [
          "./index.html",
          "./src/**/*.{js,ts,jsx,tsx}",
        ],
        theme: {
          extend: {
            fontFamily: {
              sans: [
                'Product Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 
                'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'
              ],
              'product-sans': ['Product Sans', 'sans-serif'],
            },
          },
        },
      },
    }),
    react()
  ],
});