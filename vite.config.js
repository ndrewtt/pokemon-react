import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
    base: '/pokemon-react/',
    devtools: {
        apply: 'serve',
    },
    plugins: [react()],
})