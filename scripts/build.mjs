import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'

if (existsSync('dist')) {
  rmSync('dist', { recursive: true, force: true })
}

mkdirSync('dist', { recursive: true })
cpSync('src/index.html', 'dist/index.html')
cpSync('src/app.js', 'dist/app.js')
cpSync('src/styles.css', 'dist/styles.css')

console.log('Build complete: static files copied to dist/')
