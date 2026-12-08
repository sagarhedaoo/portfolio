/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [60, 80],
  },
  async redirects() {
    return [{ source: "/resume", destination: "/files/resume.pdf", permanent: false }];
  },
  async rewrites() {
    // Agents asking for markdown get the text version of the homepage; browsers still get HTML.
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
          destination: "/index.md",
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: [
              '</index.md>; rel="alternate"; type="text/markdown"',
              '</sitemap.xml>; rel="sitemap"; type="application/xml"',
              '</files/resume.pdf>; rel="describedby"; type="application/pdf"',
              '<https://github.com/sagarhedaoo>; rel="me"',
              '<https://www.linkedin.com/in/sagarhedaoo/>; rel="me"',
            ].join(", "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
