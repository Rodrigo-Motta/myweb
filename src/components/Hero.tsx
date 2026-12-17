import { Github, Linkedin, BookOpen, GraduationCap, FileText } from 'lucide-react';
import { withBasePath } from '../utils/assetPath';

const Hero = () => {
  const socials = [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/rodrigo-m-cabral-carvalho-7422ba181/',
      icon: Linkedin,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/Rodrigo-Motta',
      icon: Github,
    },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=jaaS6acAAAAJ&hl=en',
      icon: GraduationCap,
    },
    {
      label: 'Medium',
      href: 'https://medium.com/@rodrigodamottacc',
      icon: BookOpen,
    },
  ];

  return (
    <section className="pt-24 md:pt-28 pb-10 md:pb-12 px-6 md:px-8 animate-fade-up">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left column - Portrait, Identity & Links */}
          <div className="md:col-span-5 text-center md:text-left">
            <div className="inline-block mb-4">
              <img
                src={withBasePath('eu.png')}
                alt="Portrait of Rodrigo da Motta Cabral-Carvalho"
                className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover ring-1 ring-border ring-offset-4 ring-offset-paper shadow-sm"
              />
            </div>

            <h1 className="font-serif text-xl md:text-[26px] font-medium text-ink leading-[1.2] mb-2">
              Rodrigo da Motta Cabral-Carvalho
            </h1>

            <p className="text-[13px] font-medium text-ink-muted leading-snug mb-1.5">
              Research Scientist &amp; Data Scientist @ CloudWalk, Inc.
            </p>

            <div className="space-y-0.5 text-xs text-ink-faint leading-relaxed mb-5">
              <p>M.Sc. in Neuroscience &amp; Cognition — UFABC &amp; King's College London</p>
              <p>B.Sc. in Physics — University of São Paulo (USP)</p>
            </div>

            {/* Minimalist Icon & CV Links */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-border bg-surface text-ink-muted hover:text-ink hover:border-ink/40 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Icon size={14} strokeWidth={1.75} />
                </a>
              ))}
              <a
                href={withBasePath('CV_Rodrigo_academic_up-web.pdf')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-border bg-surface text-xs font-medium text-ink-muted hover:text-ink hover:border-ink/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                <FileText size={12} strokeWidth={1.75} />
                <span>CV</span>
              </a>
            </div>
          </div>

          {/* Right column - Editorial Bio */}
          <div className="md:col-span-7 md:pt-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint mb-3">
              AI · Complex Systems · Neuroscience
            </p>

            <div className="space-y-3.5 font-serif text-[17px] md:text-[19px] text-ink-muted leading-[1.62]">
              <p className="text-ink">
                I work at the intersection of artificial intelligence and complex systems—mainly neuroscience and finance—bridging fundamental research and product development.
              </p>
              <p className="text-[15px] md:text-[16px] leading-[1.68]">
                My work has been published in <span className="text-ink">ICLR</span>,{' '}
                <span className="text-ink">Network Neuroscience</span> (MIT Press),{' '}
                <span className="text-ink">Neuroinformatics</span> (Springer), and others. I deeply value diversity, empathy, and respect.
              </p>
            </div>

            <blockquote className="mt-5 pt-4 border-t border-border/80 font-serif italic text-[15px] text-ink-faint">
              “Creativity thrives when we occasionally increase our entropy.”
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
