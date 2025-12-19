import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'


export default defineConfig({
plugins: [vue()],
base: '/vue-timer/' // 必须等于 GitHub 仓库名
})