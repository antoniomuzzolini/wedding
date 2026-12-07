import fs from 'fs'
import path from 'path'
import { GallerySections } from './types'
import UsView from './components/UsView'

const IMAGE_EXTENSIONS = /\.(jpg|jpeg|png|webp|gif|avif)$/i

/** Legge le sezioni della galleria da public/images/gallery/<sezione>/ */
function readGallery(): GallerySections {
  const galleryPath = path.join(process.cwd(), 'public', 'images', 'gallery')
  const sections: GallerySections = {}
  try {
    const dirs = fs
      .readdirSync(galleryPath, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      // "other" sempre in fondo, le altre in ordine alfabetico
      .sort((a, b) => Number(a === 'other') - Number(b === 'other') || a.localeCompare(b, 'it'))

    for (const dir of dirs) {
      const images = fs
        .readdirSync(path.join(galleryPath, dir))
        .filter((file) => IMAGE_EXTENSIONS.test(file))
        .sort((a, b) => a.localeCompare(b, 'it', { numeric: true }))
        .map((file) => `/images/gallery/${dir}/${encodeURIComponent(file)}`)
      if (images.length > 0) sections[dir] = images
    }
  } catch (error) {
    console.error('Error reading gallery:', error)
  }
  return sections
}

export default function Us() {
  return <UsView gallerySections={readGallery()} />
}
