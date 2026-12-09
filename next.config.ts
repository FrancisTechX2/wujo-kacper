import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build plain HTML/CSS/JS into out/. The deployed site runs no server code,
  // so there is nothing a visitor can execute or change. Security headers live
  // in vercel.json (static exports can't set headers from this file).
  output: "export",
  // Cloned pages keep the source's URLs, which all end in a slash (/about/, /videos/<slug>/).
  trailingSlash: true,
  experimental: {
    // Any unknown URL renders src/app/global-not-found.tsx (the cloned 404 page).
    globalNotFound: true,
  },
};

export default nextConfig;
