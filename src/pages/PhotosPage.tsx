import { useEffect, useState } from 'react'
import type { PhotoData } from '../types'
import PhotoFigure from '../components/PhotoFigure'
import './PhotosPage.css'

export default function PhotosPage() {

  const [photos, setPhotos] = useState<PhotoData[] | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('/data/photos.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load')
        return res.json()
      })
      .then((data: { photos: PhotoData[] }) => setPhotos(data.photos))
      .catch(() => setError(true))
  }, [])

  if (error) return <p>Error: could not load photos.</p>
  if (!photos) return <p>Loading…</p>

  const sportsPhotos = photos.filter(photo => photo.category === 'sports')
  const miscPhotos = photos.filter(photo => photo.category === 'misc')

  return (
    <>
  <section className="sports-section">
    <h2>Sports Photos</h2>
    {sportsPhotos.map(photo => (
      <PhotoFigure key={photo.id} photo={photo}/>
    ))}
  </section>
  <p></p>
  <section className="misc-section">
    <h2>Miscellaneous Photos</h2>
    {miscPhotos.map(photo => (
        <PhotoFigure key={photo.id} photo={photo}/>
    ))}
  </section>
  </>
)
}

