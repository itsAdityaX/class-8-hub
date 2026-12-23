import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-static-images-for-dist',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const srcImages = path.resolve(__dirname, 'images');
          const distImages = path.resolve(distDir, 'images');
          if (fs.existsSync(distDir) && fs.existsSync(srcImages)) {
            fs.cpSync(srcImages, distImages, { recursive: true, force: true });
          }
          const pwaAssets = [
            'manifest.json',
            'sw.js',
            'icon.svg',
            'icon-192.png',
            'icon-512.png',
            'icon-maskable-512.png',
            'apple-touch-icon.png',
          ];
          if (fs.existsSync(distDir)) {
            for (const file of pwaAssets) {
              const srcFile = path.resolve(__dirname, file);
              const destFile = path.resolve(distDir, file);
              if (fs.existsSync(srcFile)) {
                fs.copyFileSync(srcFile, destFile);
              }
            }
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
