import siteContent from '../content/site.json'
import skills from '../content/skills.json'
import copy from '../content/copy/en.json'
import projectContent from '../content/projects.json'

const assets = import.meta.glob([
  '../content/assets/profile/**',
  '../content/assets/resumes/**',
  '../content/assets/projects/**/web/**',
], {
  eager: true,
  import: 'default',
  query: '?url',
})

function getAsset(path) {
  const modulePath = `../content/assets/${path}`
  const asset = assets[modulePath]

  if (!asset) {
    throw new Error(`Content asset not found: ${path}`)
  }

  return asset
}

export const site = siteContent
export const contactLinks = siteContent.contactLinks
export const copyText = copy
export const skillsData = skills
export const profileImage = getAsset('profile/portrait.webp')

export const resumeVersions = siteContent.resumeVersions.map(({ asset, ...resume }) => ({
  ...resume,
  href: getAsset(asset),
}))

export const projects = projectContent.map(
  ({ cover, coverThumbnail, gallery, ...project }) => ({
    ...project,
    cover: getAsset(cover),
    coverThumbnail: getAsset(coverThumbnail),
    gallery: gallery.map(({ src, thumbnail, ...image }) => ({
      ...image,
      src: getAsset(src),
      thumbnail: getAsset(thumbnail),
    })),
  }),
)
