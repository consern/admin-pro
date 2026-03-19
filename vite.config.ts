import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import AutoImport from 'unplugin-auto-import/vite';
import ElementPlus from 'unplugin-element-plus/vite';
import IconsResolver from 'unplugin-icons/resolver';
import Icons from 'unplugin-icons/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';
import Components from 'unplugin-vue-components/vite';
import { fileURLToPath } from 'url';
import type { ConfigEnv, ProxyOptions, UserConfig } from 'vite';
import { defineConfig, loadEnv } from 'vite';
import { viteMockServe } from 'vite-plugin-mock';

export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  const root = process.cwd();
  const env = loadEnv(mode, root);
  const apiBaseUrl = env.VITE_APP_API_BASEURL || env.VITE_APP_BASEURL;
  const mockBaseUrl = env.VITE_APP_MOCK_BASEURL;
  const proxy: Record<string, string | ProxyOptions> = {};

  if (apiBaseUrl) {
    proxy[apiBaseUrl] = {
      target: 'http://localhost:9000',
      changeOrigin: true
    };
  }

  if (mockBaseUrl) {
    proxy[mockBaseUrl] = {
      target: 'http://localhost:9000',
      changeOrigin: true
    };
  }

  return {
    root,
    base: './',
    publicDir: fileURLToPath(new URL('./public', import.meta.url)),
    assetsInclude: fileURLToPath(new URL('./src/assets', import.meta.url)),
    plugins: [
      vue(),
      vueJsx(),
      // 开启mock服务器
      viteMockServe({
        // 如果接口为 /mock/xxx 以 mock 开头就会被拦截响应配置的内容
        mockPath: 'mock', // 数据模拟需要拦截的请求起始 URL
        enable: true // 本地环境是否开启 mock 功能
      }),
      // 开启ElementPlus自动引入CSS
      ElementPlus({}),
      // 自动导入组件
      AutoImport({
        resolvers: [ElementPlusResolver(), IconsResolver()],
        dts: fileURLToPath(new URL('./types/auto-imports.d.ts', import.meta.url))
      }),
      // 自动注册组件
      Components({
        resolvers: [ElementPlusResolver(), IconsResolver()],
        dts: fileURLToPath(new URL('./types/components.d.ts', import.meta.url))
      }),
      Icons({
        autoInstall: true
      })
    ],
    server: {
      host: true,
      port: 9000,
      open: false,
      cors: true,
      // 代理服务器
      // 帮助我们开发时解决跨域问题
      proxy: {
        // 这里的意思是 以/api开头发送的请求都会被转发到 http://xxx:9000
        [env.VITE_APP_API_BASEURL]: {
          target: 'http://localhost:9000',
          // 改变 Host Header
          changeOrigin: true
          // 发起请求时将 '/api' 替换为 ''
          //rewrite: (path) => path.replace(/^\/api/, ""),
        },
        [env.VITE_APP_MOCK_BASEURL]: {
          target: 'http://localhost:9000',
          // 改变 Host Header
          changeOrigin: true
          // 发起请求时将 '/api' 替换为 ''
          //rewrite: (path) => path.replace(/^\/api/, ""),
        }
      }
    },
    build: {
      sourcemap: false,
      chunkSizeWarningLimit: 400,
      rollupOptions: {
        input: {
          index: fileURLToPath(new URL('./index.html', import.meta.url))
        },
        output: {
          format: 'esm',
          chunkFileNames: 'static/js/[name]-[hash].js',
          entryFileNames: 'static/js/[name]-[hash].js',
          assetFileNames: 'static/[ext]/[name]-[hash].[ext]'
        }
      }
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '#': fileURLToPath(new URL('./types', import.meta.url))
      }
    }
  };
});
