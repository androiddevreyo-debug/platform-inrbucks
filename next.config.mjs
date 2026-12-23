import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Payload CMS and Next.js App Router configuration
};

export default withNextIntl(nextConfig);
