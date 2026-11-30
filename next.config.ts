import type { NextConfig } from "next";

// Sitio 100% estático: `npm run build` genera la carpeta `out/`, lista para GitHub Pages.
// Si publicas en un repositorio llamado distinto a "junior-1030.github.io",
// descomenta basePath y pon el nombre del repositorio (ej. "/portafolio").
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // basePath: "/portafolio",
};

export default nextConfig;
