/* import type { ProjectData } from '../types'

function ProjectCard({
    id,
    name,
    description,
    image
}: ProjectData){
    return(
        <>
        <h1>{name}</h1>
        <p>{id}</p>
        <p>{description}</p>
        <p>{image}</p>

        </>
    )
}

interface ProjectListProps { projects: ProjectData[]}

export function ProjectList({ projects }: ProjectListProps){
    return(
        <>
            <div className="projects-container">
                {projects.map(project => (
                    <ProjectCard
                    key={project.id}
                    {...project}
                    />
                ))}
            </div>
        </>
    )
} */