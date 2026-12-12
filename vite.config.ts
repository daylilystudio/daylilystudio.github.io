import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    base: "/",
    build: {
        chunkSizeWarningLimit: 600,
        // Safari 16.3 以前不支援 class 的 static {} 區塊（three.js 有用到），整站會 SyntaxError；往下編譯到 Safari 15
        target: ['es2020', 'chrome100', 'edge100', 'firefox100', 'safari15'],
        rolldownOptions: {
            output: {
                // three.js 和 firebase 比較大，拆開讓瀏覽器分別快取
                codeSplitting: {
                    groups: [
                        { name: 'three', test: /node_modules[\\/]three[\\/]/, priority: 3 },
                        { name: 'firebase', test: /node_modules[\\/](firebase|@firebase)[\\/]/, priority: 2 },
                        { name: 'vendor', test: /node_modules[\\/](react|react-dom|react-router|scheduler|motion|motion-dom|motion-utils|framer-motion)[\\/]/, priority: 1 },
                    ],
                },
            },
        },
    },
})
