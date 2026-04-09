/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Включаем статический экспорт (это важно!)
  output: "export",
  
  // Отключаем оптимизацию картинок через сервер (она не работает на GitHub Pages)
  images: {
    unoptimized: true,
  },
  
  // Если репозиторий называется не как username.github.io, а например "spiderman-portfolio"
  // То раскомментируй строку ниже и замени "название-твоего-репозитория"
  // basePath: "/название-твоего-репозитория",
};

export default nextConfig;