import type { MetadataRoute } from "next";

// Solace View Homes is "Opening Soon" — keep this build out of search
// engines entirely until the business is ready to launch publicly.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
