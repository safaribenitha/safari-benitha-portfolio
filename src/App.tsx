import About from './components/About';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink font-body text-mist antialiased">
      <Hero />
      <main>
        <About />
        <Experience />
        <Skills />
        <Projects />
        <section id="what-i-build" className="section">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="eyebrow">Engineering Focus</p>
              <h2 className="section-title">What I Build</h2>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Data pipelines that clean, validate, reconcile, and export operational datasets.',
                'FastAPI services that expose reliable endpoints with validation and clear error handling.',
                'AI-assisted workflow tools that convert messy business input into structured decisions.',
                'Operations technology systems that connect physical assets, CRM data, and maintenance workflows.',
              ].map((item) => (
                <article className="surface accent-strip p-5" key={item}>
                  <p className="text-base leading-7 text-mist">{item}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
