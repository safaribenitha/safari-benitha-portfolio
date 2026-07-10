import { ExternalLink, Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

const contactActions = [
  {
    label: 'Email Me',
    detail: 'safaribenitha@gmail.com',
    href: 'mailto:safaribenitha@gmail.com?subject=Backend%20Engineer%20Opportunity',
    icon: Mail,
    external: false,
  },
  {
    label: 'Call Me',
    detail: '+48 698 737 021',
    href: 'tel:+48698737021',
    icon: Phone,
    external: false,
  },
  {
    label: 'WhatsApp',
    detail: 'Message directly',
    href: 'https://wa.me/48698737021',
    icon: MessageCircle,
    external: true,
  },
  {
    label: 'LinkedIn',
    detail: 'Professional profile',
    href: 'https://www.linkedin.com/in/safari-u-benitha-09bb32332',
    icon: Linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    detail: 'Project repositories',
    href: 'https://github.com/safaribenitha',
    icon: Github,
    external: true,
  },
  {
    label: 'Poznań, Poland',
    detail: 'Open in Google Maps',
    href: 'https://www.google.com/maps/search/?api=1&query=Pozna%C5%84%2C%20Poland',
    icon: MapPin,
    external: true,
  },
];

function Contact() {
  return (
    <section id="contact" className="section bg-[#0a1525]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface accent-strip p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="section-title">Let&apos;s build reliable data, backend, and automation systems.</h2>
              <p className="mt-5 max-w-2xl leading-7 text-muted">
                Reach out for backend engineering, data engineering, AI automation, or operations technology roles.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {contactActions.map(({ label, detail, href, icon: Icon, external }) => (
                <a
                  className="group flex min-h-24 items-center gap-4 rounded-lg border border-line bg-white/[0.04] p-4 transition duration-200 hover:-translate-y-1 hover:scale-[1.01] hover:border-gold hover:bg-gold/10 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink"
                  href={href}
                  key={label}
                  rel={external ? 'noreferrer' : undefined}
                  target={external ? '_blank' : undefined}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-gold/30 bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-ink">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-semibold text-cream">
                      {label}
                      {external ? <ExternalLink aria-hidden="true" className="shrink-0 text-muted" size={14} /> : null}
                    </span>
                    <span className="mt-1 block break-words text-sm text-muted">{detail}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
