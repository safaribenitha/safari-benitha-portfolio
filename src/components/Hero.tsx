import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

function Hero() {
  return (
    <header className="relative isolate min-h-[92vh] overflow-hidden border-b border-line bg-ink">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,17,31,0.18),rgba(8,17,31,0.94)),url('/tech-background.svg')] bg-cover bg-center" />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <a href="#top" className="font-heading text-lg font-semibold tracking-wide text-cream">
          Safari Umutesi Benitha
        </a>
        <div className="hidden items-center gap-5 text-sm text-muted sm:flex">
          <a className="nav-link" href="#about">About</a>
          <a className="nav-link" href="#experience">Experience</a>
          <a className="nav-link" href="#projects">Projects</a>
          <a className="nav-link" href="#skills">Skills</a>
          <a className="nav-link" href="#contact">Contact</a>
        </div>
      </nav>

      <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 lg:min-h-[74vh] lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <p className="eyebrow">Data Engineering | Backend Engineering | AI Automation | Operations Technology</p>
          <h1 className="mt-5 max-w-4xl font-heading text-4xl font-bold leading-tight text-cream sm:text-5xl lg:text-6xl">
            Safari Umutesi Benitha
          </h1>
          <p className="mt-5 max-w-3xl text-2xl font-semibold text-amber sm:text-3xl">
            Data Engineering &amp; Backend Automation Portfolio
          </p>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
            Building data pipelines, FastAPI systems, AI workflow tools, and operations technology projects that connect
            business processes with reliable software.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="btn-primary" href="#projects">
              <ArrowDown aria-hidden="true" size={18} />
              View Projects
            </a>
            <a className="btn-secondary" href="https://github.com/safaribenitha" target="_blank" rel="noreferrer">
              <Github aria-hidden="true" size={18} />
              GitHub
            </a>
            <a className="btn-secondary" href="https://www.linkedin.com/in/safari-u-benitha-09bb32332" target="_blank" rel="noreferrer">
              <Linkedin aria-hidden="true" size={18} />
              LinkedIn
            </a>
            <a className="btn-secondary" href="#contact">
              <Mail aria-hidden="true" size={18} />
              Contact
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.12, duration: 0.55, ease: 'easeOut' }}
          className="surface relative mx-auto w-full max-w-sm overflow-hidden p-4"
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-purple to-cyan" />
          <div className="aspect-[4/5] overflow-hidden rounded-md border border-line bg-night">
            {/* TODO: replace public/profile.jpg with Safari's final preferred professional photo if needed. */}
            <img
              src="/profile.jpg"
              alt="Safari Umutesi Benitha profile"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-md border border-line bg-white/[0.04] p-3">
              <p className="font-semibold text-cream">Focus</p>
              <p className="mt-1 text-muted">Data + APIs</p>
            </div>
            <div className="rounded-md border border-line bg-white/[0.04] p-3">
              <p className="font-semibold text-cream">Systems</p>
              <p className="mt-1 text-muted">Operations tech</p>
            </div>
          </div>
        </motion.div>
      </section>
    </header>
  );
}

export default Hero;
