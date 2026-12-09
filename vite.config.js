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
  const { seo } = siteContent
  const socialMetadata = [
    ['og:type', 'website'],
    ['og:url', seo.canonicalUrl],
    ['og:title', seo.title],
    ['og:description', seo.description],
    ['og:image', seo.socialImage],
    ['og:image:type', 'image/png'],
    ['og:image:width', '1200'],
    ['og:image:height', '630'],
    ['og:image:alt', seo.socialImageAlt],
    ['twitter:card', 'summary_large_image'],
    ['twitter:title', seo.title],
    ['twitter:description', seo.description],
    ['twitter:image', seo.socialImage],
    ['twitter:image:alt', seo.socialImageAlt],
  ]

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
              content: siteContent.seo.description,
            },
            injectTo: 'head',
          },
          {
            tag: 'meta',
            attrs: {
              name: 'theme-color',
              content: seo.themeColor,
            },
            injectTo: 'head',
          },
          {
            tag: 'link',
            attrs: {
              rel: 'canonical',
              href: seo.canonicalUrl,
            },
            injectTo: 'head',
          },
          ...socialMetadata.map(([property, content]) => ({
            tag: 'meta',
            attrs: {
              ...(property.startsWith('og:')
                ? { property }
                : { name: property }),
              content,
            },
            injectTo: 'head',
          })),
        ],
      }
    },
  }
}

export default defineConfig({
  base: '/portfolio/',
  plugins: [react(), injectSiteMetadata()],
})
