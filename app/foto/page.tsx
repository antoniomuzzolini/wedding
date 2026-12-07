import fs from 'fs'
import path from 'path'
import { ALBUMS, AlbumId, DEFAULT_ALBUM } from './constants'
import PhotosView from './components/PhotosView'

const IMAGE_EXTENSIONS = /\.(jpg|jpeg|png|webp|gif|avif)$/i

function readAlbumImages(folder: string): string[] {
  const dir = path.join(process.cwd(), 'public', 'images', 'foto', folder)
  try {
    return fs
      .readdirSync(dir)
      .filter((file) => IMAGE_EXTENSIONS.test(file))
      .sort((a, b) => a.localeCompare(b, 'it', { numeric: true }))
      .map((file) => `/images/foto/${folder}/${encodeURIComponent(file)}`)
  } catch {
    return []
  }
}

function isAlbumId(value: unknown): value is AlbumId {
  return ALBUMS.some((album) => album.id === value)
}

export default async function Foto({
  searchParams,
}: {
  searchParams: Promise<{ album?: string; id?: string }>
}) {
  const { album, id } = await searchParams

  const images = Object.fromEntries(
    ALBUMS.map((a) => [a.id, readAlbumImages(a.folder)])
  ) as Record<AlbumId, string[]>

  return (
    <PhotosView
      images={images}
      initialAlbum={isAlbumId(album) ? album : DEFAULT_ALBUM}
      guestCode={id ?? null}
    />
  )
}
