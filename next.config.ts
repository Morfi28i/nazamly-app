import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/nazamly-app",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
