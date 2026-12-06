import type { PhotoData } from '../types'
import PhotoFigure from '../components/PhotoFigure'
import './JumpshotPage.css'
import { useState, useEffect } from 'react'



export default function JumpshotPage() {
  const [project_photos, setPhotos] = useState<PhotoData[] | null>(null)
    const [error, setError] = useState(false)
  
    useEffect(() => {
      fetch('/data/project_photos.json')
        .then(res => {
          if (!res.ok) throw new Error('Failed to load')
          return res.json()
        })
        .then((data: { photos: PhotoData[] }) => setPhotos(data.photos))
        .catch(() => setError(true))
    }, [])
  
    if (error) return <p>Error: could not load photos.</p>
    if (!project_photos) return <p>Loading…</p>

    const jumpshotPhotos = project_photos.filter(photo => photo.category === 'jumpshot');
  
  return (
    <section className="jumpshot-section">
        <h2>About the Project</h2>
          <a href="https://mangorang.itch.io/make-this-jumpshot-or-the-world-explodes" target="_blank">Play on itch.io</a>
          <p>
            This game was originally created during the 7-day Juniper Dev Game Jam in June 2026. The player shoots
            a crumpled piece of paper into a recycling bin with existential stakes. Choose what stakes you want
            to risk before each shot and the outcome of your shot determines whether that consequence occurs. For example,
            the player could end end bullying, give your dog the ability to speak in real life, or prevent the world
            from exploding.
          </p>
          <div className="main-photos">
            {jumpshotPhotos.map(photo => (
                <PhotoFigure key={photo.id} photo={photo}/>
            ))}
          </div>
          <p></p>
          <h2>Technical Aspects</h2>
          <p>This game was developed in the Unity Engine in C# without the use of generative AI. It is currently undergoing a rework.</p>
          <p>All 3D assets are credited on the itch.io page.</p>
    
    
      </section>
  )
}

