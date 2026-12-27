 

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",

  async redirects() {
    return [
      {
        // Matches any path that has /courses/[something]/content/[rest-of-the-path]
        source: '/courses/:courseId/content/:slug*',
        destination: '/courses/:courseId/learn/:slug*',
        permanent: true, // Triggers a 301 Permanent Redirect
      },
    ]
  },
};

export default nextConfig;
