import { Link } from "react-router-dom"
import type { ProjectData } from "../types"

export default function ProjectCard({ name, url, description, image }: ProjectData) {
    const card = (
        <div className="card">
            <h3>{name}</h3>
            <p>{description}</p>
            <img src={image} />
        </div>
    )

    return url !== "" ? (
        <Link to={`/${url}`} className="card-link">
            {card}
        </Link>
    ) : (
        <div className="card-link">{card}</div>
    )
}