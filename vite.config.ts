import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const resume = readFileSync(new URL('./public/documents/resume.pdf', import.meta.url))
const resumeVersion = createHash('sha256').update(resume).digest('hex').slice(0, 12)

export default defineConfig({
  define: { 'import.meta.env.RESUME_VERSION': JSON.stringify(resumeVersion) },
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  base: process.env.VITE_BASE || '/',
  server: { port: 5173 },
  preview: { port: 4173 },
  build: { target: 'es2020' },
})
