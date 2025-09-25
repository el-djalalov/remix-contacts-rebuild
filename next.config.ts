import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "sessionize.com",
			},
		],
	},
};

export default nextConfig;
