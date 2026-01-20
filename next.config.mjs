/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "avatars.githubusercontent.com",
      "hk-portal-web.oss-cn-hongkong.aliyuncs.com",
    ],
  },
};

module.exports = nextConfig;
