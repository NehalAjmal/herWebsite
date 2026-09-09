import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function prerender() {
  const templatePath = path.resolve(__dirname, 'dist/index.html')
  
  if (!fs.existsSync(templatePath)) {
    console.error('Template not found at', templatePath)
    return
  }

  const template = fs.readFileSync(templatePath, 'utf-8')
  
  // Dynamic import of the server build
  const { render } = await import('./dist-server/entry-server.js')
  
  // Render the app HTML
  const appHtml = render()
  
  // Inject HTML into the template
  const html = template.replace(`<div id="root"></div>`, `<div id="root">${appHtml}</div>`)
  
  fs.writeFileSync(templatePath, html)
  console.log('✅ Prerendering complete. SEO is now optimized.')
  
  // Clean up the server build since we only need dist
  fs.rmSync(path.resolve(__dirname, 'dist-server'), { recursive: true, force: true })
}

prerender()
