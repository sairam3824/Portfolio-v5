// Vite configuration for Portfolio-v5
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import viteCompression from "vite-plugin-compression";
import { VitePWA } from "vite-plugin-pwa";
import { profileDetails, siteMetadata } from "./src/data/siteMetadata";

export default defineConfig({
    plugins: [
        react(),
        viteCompression({
            algorithm: "gzip",
            ext: ".gz",
            threshold: 512,
            deleteOriginFile: false,
        }),
        viteCompression({
            algorithm: "brotliCompress",
            ext: ".br",
            threshold: 512,
            deleteOriginFile: false,
        }),
        VitePWA({
            registerType: "autoUpdate",
            minify: true,
            disable: process.env.DISABLE_PWA === "true",
            workbox: {
                globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,avif,woff2,jpg,jpeg,pdf}"],
                navigateFallback: "/index.html",
                navigateFallbackDenylist: [/^\/api/],
                cleanupOutdatedCaches: true,
                skipWaiting: true,
                clientsClaim: true,
            },
            manifest: {
                name: `${profileDetails.name} Portfolio V5`,
                short_name: "SRM V5",
                description: `${siteMetadata.manifestDescription} - recruiter dashboard edition`,
                lang: "en",
                dir: "ltr",
                theme_color: "#171d2b",
                background_color: "#f6f2ea",
                display: "standalone",
                start_url: "/",
                scope: "/",
                orientation: "portrait-primary"
            }
        })
    ],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    build: {
        target: "esnext",
        modulePreload: {
            polyfill: false,
        },
        cssCodeSplit: true,
        rollupOptions: {
            output: {
                manualChunks: (id) => {
                    if (id.includes("node_modules")) {
                        if (id.includes("react") || id.includes("react-dom") || id.includes("react-router") || id.includes("react-helmet-async")) {
                            return "vendor";
                        }
                        if (id.includes("lucide-react")) return "icons";
                    }
                },
            },
        },
        chunkSizeWarningLimit: 1000,
        sourcemap: false,
        minify: "terser",
        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true,
                passes: 2,
            },
        },
    },
});
