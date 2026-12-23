/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gambar sudah dikompres ke WebP, jadi tidak perlu dioptimalkan lagi oleh server
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/support', destination: '/help-center', permanent: true },
      { source: '/documentation', destination: '/help-center', permanent: true },
    ]
  },
}

export default nextConfig
