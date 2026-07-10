import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow">Featured Projects</p>
          <h2 className="section-title">Portfolio projects built around real operational problems.</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
