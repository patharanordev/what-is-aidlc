import type { NextConfig } from "next";

/** Static content only: no server features needed, so export as a static site. */
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
};

export default nextConfig;
