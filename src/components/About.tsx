function About() {
  return (
    <section id="about" className="section">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="eyebrow">About</p>
          <h2 className="section-title">Operational software with clear engineering habits.</h2>
        </div>
        <div className="surface accent-strip p-6 sm:p-8">
          <p className="text-lg leading-8 text-mist">
            A hands-on Data Engineering and Backend Automation builder focused on operational intelligence, API
            integrations, validation pipelines, and AI-assisted workflow systems.
          </p>
          <p className="mt-5 leading-7 text-muted">
            My projects are built around practical systems: data that needs to be cleaned, business records that need to
            be reconciled, APIs that need reliable validation, and workflows that need structured decision support.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
