import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
const policy =
  "default-src 'self'; script-src 'self' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com; font-src 'self' data:; connect-src 'self' https://api.open-meteo.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; object-src 'none'; base-uri 'none'; form-action 'none'";
const headers = {
  "Content-Security-Policy": policy + "; frame-ancestors 'none'",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy":
    "geolocation=(self), camera=(), microphone=(), payment=()",
};
export default defineConfig({
  plugins: [
    react(),
    {
      name: "static-policy",
      apply: "build",
      transformIndexHtml() {
        return [
          {
            tag: "meta",
            attrs: { "http-equiv": "Content-Security-Policy", content: policy },
            injectTo: "head-prepend",
          },
        ];
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "_headers",
          source:
            "/*\n" +
            Object.entries(headers)
              .map(([key, value]) => "  " + key + ": " + value)
              .join("\n") +
            "\n",
        });
      },
    },
  ],
  base: "./",
  server: {
    host: "127.0.0.1",
    fs: {
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/.review/**"],
    },
  },
  preview: { host: "127.0.0.1", headers },
});
