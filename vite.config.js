import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const siteContent = JSON.parse(
  readFileSync(new URL('./content/site.json', import.meta.url), 'utf8'),
)

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function injectSiteMetadata() {
  return {
    name: 'inject-site-metadata',
    transformIndexHtml(html) {
      const htmlWithLanguage = html.replace(
        '<html>',
        `<html lang="${escapeHtml(siteContent.language)}">`,
      )

      if (htmlWithLanguage === html) {
        throw new Error('Could not set the document language in index.html')
      }

      return {
        html: htmlWithLanguage,
        tags: [
          {
            tag: 'title',
            children: escapeHtml(siteContent.seo.title),
            injectTo: 'head',
          },
          {
            tag: 'meta',
            attrs: {
              name: 'description',
              content: escapeHtml(siteContent.seo.description),
            },
            injectTo: 'head',
          },
          {
            tag: 'meta',
            attrs: {
              name: 'theme-color',
              content: escapeHtml(siteContent.seo.themeColor),
            },
            injectTo: 'head',
          },
        ],
      }
    },
  }
}

export default defineConfig({
  base: '/portfolio/',
  plugins: [react(), injectSiteMetadata()],
})
