import type { PhotoData } from '../types'
import PhotoFigure from '../components/PhotoFigure'
import './VSPage.css'
import { useState, useEffect } from 'react'



export default function VSPage() {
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

    const vsPhotos = project_photos.filter(photo => photo.category === 'vs');
  
  return (
    <section className="vs-section">
    <h2>About the Project</h2>
        <a href="https://www.vintagestory.at/" target="_blank">About Vintage Story</a>
        <p>
          This is a work-in-progress mod for Vintage Story that adds the Eldritch Hunter
          as a playable character class. The class adds a brand-new mechanic to the game that will allow players 
          to collect "souls" from slain eldritch horrors to use as consumable resources 
          for casting magic spells. Our motivation for this project was to give players
          a fun incentive to venture out during Temporal Storms while also adding a
          new type of way to attack at range with magic. 
        </p>
        <div className="main-photos">
          {vsPhotos.map(photo => (
              <PhotoFigure key={photo.id} photo={photo}/>
          ))}
        </div>
        <p>As an Eldritch Hunter, the player has:</p>
        <ul>
          <li>New, exclusively-craftable weapons such as the magic wand and mage staff</li>
          <li>Massively increased stats and soul drops during Temporal Storms</li>
        </ul>
        <p>
          The mod changes eldritch horrors to drop collectible souls upon death,
          the amount of which increases dramatically during Storms.
          Similarly to how bows consume arrows from your inventory upon firing,
          magic weapons consume souls.
        </p>
        <p></p>
        <h2>Technical Aspects</h2>
        <p>This mod is being developed using Anego Studios' custom modding API in C#.
          Collaborating with one other developer.</p>
        <p>
          Development of this project began in November 2026, and its first
          version will be ready for download in early 2027.
        </p> 
    </section>
  )
}

