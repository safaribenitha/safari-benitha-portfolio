type SkillGroupProps = {
  title: string;
  skills: string[];
};

function SkillGroup({ title, skills }: SkillGroupProps) {
  return (
    <article className="surface p-5">
      <h3 className="font-heading text-xl font-semibold text-cream">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span className="tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

export default SkillGroup;
