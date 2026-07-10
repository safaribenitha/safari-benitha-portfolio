import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';

function ProjectCard({ title, url, description, tags }: Project) {
  return (
    <article className="surface group flex h-full flex-col p-5 transition duration-200 hover:-translate-y-1 hover:border-gold/60 hover:shadow-glow">
      <div className="flex items-start justify-between gap-4">
        <h3 className="min-w-0 font-heading text-xl font-semibold leading-snug text-cream">{title}</h3>
        <ArrowUpRight aria-hidden="true" className="mt-1 shrink-0 text-gold transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={20} />
      </div>
      <p className="mt-4 flex-1 text-sm leading-7 text-muted sm:text-base">{description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <a
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md border border-line px-4 text-sm font-semibold text-amber transition hover:border-gold hover:bg-gold/10 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink"
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${title} on GitHub`}
      >
        View GitHub Repository
      </a>
    </article>
  );
}

export default ProjectCard;
