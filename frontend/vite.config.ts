import { defineConfig } from "vite";

// GitHub Pages serves project sites under /<repo>/, so the deploy workflow sets BASE_PATH.
export default defineConfig({
  base: process.env.BASE_PATH ? `${process.env.BASE_PATH.replace(/\/$/, "")}/` : "/",
});
