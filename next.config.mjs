/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  devIndicators: false,
  // experimental: {
  //   agentFeedback: true,
  // },
  // cacheComponents: true,
  // partialPrefetching: true,
  images:{
    remotePatterns:[
      {
        protocol:'https',
        hostname:'i.pinimg.com'
      },
      {
        protocol:'https',
        hostname:'in.pinterest.com'
      }
    ]
  }
};

export default nextConfig;
