import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.137.28",
    "192.168.137.*",
    "192.168.43.52",
    "192.168.*",
    "localhost:3000",
    "localhost",
    "127.0.0.1"
  ],
};

export default nextConfig;
