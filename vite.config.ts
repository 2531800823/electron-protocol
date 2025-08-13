import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import electron from 'vite-plugin-electron'
import renderer from 'vite-plugin-electron-renderer'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    electron([
      {
        // Main-Process entry file of the Electron App.
        entry: 'electron/main/index.ts',
        onstart(options) {
          if (process.env.VSCODE_DEBUG) {
            // Start Electron App when debugging in VSCode
            console.log('[startup] Electron App')
          } else {
            options.startup()
          }
        },
        vite: {
          build: {
            sourcemap: !process.env.ELECTRON_RENDERER_URL,
            minify: process.env.ELECTRON_RENDERER_URL ? 'esbuild' : false,
            outDir: 'dist-electron/main',
            rollupOptions: {
              external: ['electron']
            }
          }
        }
      },
      {
        entry: 'electron/preload/index.ts',
        onstart(options) {
          // Notify the Renderer-Process to reload the page when the Preload-Scripts build is complete, 
          // instead of restarting the entire Electron App.
          options.reload()
        },
        vite: {
          build: {
            sourcemap: 'inline',
            minify: process.env.ELECTRON_RENDERER_URL ? 'esbuild' : false,
            outDir: 'dist-electron/preload',
            rollupOptions: {
              external: ['electron']
            }
          }
        }
      }
    ]),
    renderer()
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  build: {
    rollupOptions: {
      output: {
        // 代码分包配置
        manualChunks: {
          // 将 React 相关库打包到 vendor 中
          'vendor-react': ['react', 'react-dom'],
          // 将 React Router 打包到 vendor-router 中
          'vendor-router': ['react-router-dom'],
          // 将 Electron 相关库打包到 vendor-electron 中
          'vendor-electron': ['electron-updater']
        },
        // 自定义 chunk 文件名格式
        chunkFileNames: (chunkInfo) => {
          const facadeModuleId = chunkInfo.facadeModuleId ? chunkInfo.facadeModuleId.split('/').pop() : 'chunk';
          return `js/[name]-[hash].js`;
        },
        // 自定义入口文件名格式
        entryFileNames: 'js/[name]-[hash].js',
        // 自定义资源文件名格式
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/\.(css)$/.test(assetInfo.name)) {
            return `css/[name]-[hash].${ext}`;
          }
          if (/\.(png|jpe?g|gif|svg|webp|ico)$/.test(assetInfo.name)) {
            return `images/[name]-[hash].${ext}`;
          }
          return `assets/[name]-[hash].${ext}`;
        }
      }
    },
    // 启用源码映射，便于调试
    sourcemap: true,
    // 设置 chunk 大小警告阈值
    chunkSizeWarningLimit: 1000
  },
  // 开发服务器配置
  server: {
    port: 5173,
    host: true
  }
})
