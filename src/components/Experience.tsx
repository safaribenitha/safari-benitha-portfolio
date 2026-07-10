const experiences = [
  {
    company: 'Zipline Rwanda',
    location: 'Remote',
    title: 'Technical Operations & Drone Systems Support',
    dates: 'May 2023 – August 2025',
    bullets: [
      'Supported autonomous aerial delivery operations by diagnosing hardware and software issues across drone systems.',
      'Analyzed flight logs, telemetry, and maintenance data to identify faults and improve system reliability.',
      'Worked with embedded subsystems including sensors, payload mechanisms, and launch equipment.',
      'Collaborated with cross-functional engineering and operations teams to resolve technical issues efficiently.',
      'Followed and improved standard operating procedures and troubleshooting documentation.',
      'Contributed to operational reliability through data analysis and systematic root-cause investigation.',
    ],
  },
  {
    company: 'Ampersand',
    location: 'Kigali, Rwanda',
    title: 'Fleet Operations & Battery Systems Support',
    dates: 'February 2021 – July 2025',
    context:
      'Ampersand is a pioneer in mass e-mobility in Africa, managing a large fleet of electric motorbikes and battery-swapping stations across Kigali.',
    bullets: [
      'Supported electric motorcycle fleet operations and battery-swapping station workflows.',
      'Assisted with troubleshooting of battery, charging, and fleet availability issues.',
      'Monitored operational data to identify recurring technical and service problems.',
      'Coordinated with operations teams to keep electric mobility assets available and reliable.',
      'Documented issues, escalations, and recurring patterns to support process improvement.',
      'Contributed to cleaner mobility operations through reliable field support and operational tracking.',
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="section bg-night">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow">Experience</p>
          <h2 className="section-title">Technical operations experience connected to real systems.</h2>
          <p className="mt-4 leading-7 text-muted">
            Practical exposure across autonomous delivery operations, electric mobility assets, telemetry, hardware
            troubleshooting, and operational data patterns.
          </p>
        </div>
        <div className="mt-8 space-y-5">
          {experiences.map((experience) => (
            <article className="surface accent-strip p-5 sm:p-7" key={`${experience.company}-${experience.title}`}>
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-cream">{experience.company}</h3>
                  <p className="mt-1 font-semibold text-amber">{experience.title}</p>
                  <p className="mt-1 text-sm text-muted">{experience.location}</p>
                </div>
                <p className="rounded-md border border-gold/30 bg-gold/10 px-3 py-2 text-sm font-semibold text-cream">
                  {experience.dates}
                </p>
              </div>
              {'context' in experience && experience.context ? (
                <p className="mt-5 rounded-md border border-line bg-white/[0.035] p-4 text-sm leading-7 text-muted">
                  {experience.context}
                </p>
              ) : null}
              <ul className="mt-5 grid gap-3 md:grid-cols-2">
                {experience.bullets.map((bullet) => (
                  <li className="flex gap-3 text-sm leading-7 text-mist" key={bullet}>
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
