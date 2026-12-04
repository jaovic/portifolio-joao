import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Old pages of the previous site now live as sections of the single page.
  async redirects() {
    return [
      { source: "/sobre", destination: "/#about", permanent: true },
      { source: "/projetos", destination: "/#work", permanent: true },
      { source: "/contato", destination: "/#contact", permanent: true },
      { source: "/resume", destination: "/cv", permanent: true },
    ];
  },
};

export default nextConfig;
