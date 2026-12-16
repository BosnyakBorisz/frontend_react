import {ProjectCard} from './ProjectCard'
export function ProjectList({ projects }) {
    return (
        <section id="projects" className="container">
            <h2 className="mb-3">Projektek</h2>

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        title={project.title}
                        technology={project.technology}
                        completed={project.completed}
                    />
                ))}
            </div>
        </section>
    );
}