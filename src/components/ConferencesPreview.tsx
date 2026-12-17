import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { conferenceAppearances } from '../lib/conferences';

const ConferencesPreview = () => {
  const sortedAppearances = [...conferenceAppearances].sort(
    (a, b) => Number(b.year) - Number(a.year),
  );

  return (
    <section className="py-8 md:py-10 px-6 md:px-8 border-t border-border/70">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-ink/15 mb-1">
          <h2 className="font-serif text-xl md:text-2xl font-medium text-ink">
            Conferences &amp; Talks
          </h2>
          <Link
            to="/conferences"
            className="group inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
          >
            <span>All conferences</span>
            <ArrowRight
              size={13}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="divide-y divide-border/80">
          {sortedAppearances.map((appearance) => (
            <article
              key={appearance.id}
              className="py-3 md:py-3.5 grid md:grid-cols-12 gap-1 md:gap-5 items-baseline"
            >
              <div className="md:col-span-3 flex items-baseline gap-2.5 text-xs">
                <span className="font-serif text-sm text-ink tabular-nums">
                  {appearance.year}
                </span>
                <span className="text-ink-faint">{appearance.location}</span>
              </div>

              <div className="md:col-span-6">
                <h3 className="font-serif text-[16px] text-ink leading-snug">
                  {appearance.title}
                </h3>
                <p className="text-xs text-accent mt-0.5">{appearance.event}</p>
              </div>

              <div className="md:col-span-3 flex flex-wrap md:justify-end gap-4 mt-1 md:mt-0">
                {appearance.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-xs font-medium text-ink editorial-underline hover:text-accent"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={12}
                      className="text-ink-faint transition-transform duration-200 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConferencesPreview;
