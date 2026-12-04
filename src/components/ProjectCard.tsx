import {Link} from "react-router-dom"
import type { ProjectData } from "../types";

export default function ProjectCard({ name, description, image }: ProjectData) {
    return (
        <Link to={name !== "Personal Site" ? `/${encodeURIComponent(name)}`: `/`} className="card-link">
            <div className="card">
                <p>{name}</p>
                <p>Description: {description}</p>
                <p>Image: {image}</p>
            </div>
        </Link>
    );
}