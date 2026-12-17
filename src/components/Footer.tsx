import { ArrowUpRight } from 'lucide-react';
import { withBasePath } from '../utils/assetPath';

const Footer = () => {
  const links = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rodrigo-m-cabral-carvalho-7422ba181/' },
    { label: 'GitHub', href: 'https://github.com/Rodrigo-Motta' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=jaaS6acAAAAJ&hl=en' },
    { label: 'Medium', href: 'https://medium.com/@rodrigodamottacc' },
    { label: 'CV', href: withBasePath('CV_Rodrigo_academic_up-web.pdf') },
  ];

  return (
    <footer className="border-t border-border/80 mt-8 py-7 px-6 md:px-8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-ink-faint">
          © {new Date().getFullYear()} Rodrigo da Motta Cabral-Carvalho
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-0.5 text-xs text-ink-muted hover:text-ink transition-colors"
            >
              <span>{link.label}</span>
              <ArrowUpRight
                size={12}
                className="opacity-40 transition-transform duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
