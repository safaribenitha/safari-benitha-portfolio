import SkillGroup from './SkillGroup';

const skillGroups = [
  {
    title: 'Data Engineering',
    skills: ['Python', 'pandas', 'SQLAlchemy', 'PostgreSQL', 'ETL', 'data validation', 'CSV/JSON pipelines'],
  },
  {
    title: 'Backend/API',
    skills: ['FastAPI', 'REST APIs', 'Pydantic', 'Uvicorn', 'async Python', 'error handling', 'logging'],
  },
  {
    title: 'AI Automation',
    skills: ['LLM workflow design', 'structured outputs', 'prompt engineering', 'AI-assisted analysis tools'],
  },
  {
    title: 'DevOps/Tools',
    skills: ['Git', 'GitHub', 'Docker basics', 'VS Code', 'pytest', 'virtual environments'],
  },
  {
    title: 'Programming',
    skills: ['Python', 'C++', 'TypeScript basics'],
  },
];

function Skills() {
  return (
    <section id="skills" className="section bg-[#0b1424]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow">Skills</p>
          <h2 className="section-title">A practical toolkit for data, APIs, automation, and operations.</h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <SkillGroup key={group.title} {...group} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
