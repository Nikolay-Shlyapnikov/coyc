import type { NextConfig } from "next";

/**
 * Лендинг собирается в статику (`out/`) и лежит на отдельном домене
 * (обычный хостинг Рег.ру, без Node.js). Поэтому, в отличие от платформы
 * (`output: "standalone"` + Docker), здесь `output: "export"`.
 *
 * `NEXT_PUBLIC_BASE_PATH` нужен только для демо в подпапке (GitHub Pages).
 * На своём домене переменную не задаём.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  reactCompiler: true,
  trailingSlash: true,
  basePath,
  images: {
    // Оптимизатор картинок требует сервер, в статике отдаём файлы как есть.
    unoptimized: true,
  },
};

export default nextConfig;
