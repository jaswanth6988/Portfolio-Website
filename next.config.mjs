const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath,
  ...(basePath ? { output: "export" } : {}),
  images: { unoptimized: true },
};
export default nextConfig;
