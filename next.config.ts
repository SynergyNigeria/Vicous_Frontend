import type { NextConfig } from "next";

// PythonAnywhere username comes from env, e.g. "vicousluxury"
// In production: PYTHONANYWHERE_USER=vicousluxury → hostname = vicousluxury.pythonanywhere.com
const paUser = process.env.PYTHONANYWHERE_USER;

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      // Local dev
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/media/**",
      },
      // PythonAnywhere production
      ...(paUser
        ? [
            {
              protocol: "https" as const,
              hostname: `${paUser}.pythonanywhere.com`,
              pathname: "/media/**",
            },
          ]
        : []),
    ],
  },
};

export default nextConfig;
