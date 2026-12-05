import type { PhotoData } from "../types"


export default function PhotoFigure({ photo }: { photo: PhotoData }) {
  return (
    <figure className="photo">
      <img src={photo.image} alt={photo.alt} />
      <figcaption>{photo.description}</figcaption>
    </figure>
  )
}