import { ArrowUpRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

type IndexEntry = {
  venue: string;
  subtitle?: string;
  location: string;
  year: string;
  type: 'Talk' | 'Oral presentation' | 'Publication & Poster' | 'Poster' | 'Research visit' | 'Lecturer';
  links?: Array<{ label: string; href: string }>;
};

const indexEntries: IndexEntry[] = [
  // 2026
  {
    venue: 'ICLR 2026',
    subtitle: 'Characterizing Human Semantic Navigation in Concept Production as Trajectories in Embedding Space',
    location: 'Rio de Janeiro, Brazil',
    year: '2026',
    type: 'Publication & Poster',
    links: [
      { label: 'Paper', href: 'https://doi.org/10.48550/arXiv.2602.05971' },
      { label: 'Poster', href: 'https://iclr.cc/virtual/2026/poster/10009590' },
    ],
  },
  {
    venue: 'Journée de la recherche 2026',
    subtitle: 'Université de Montréal — Characterizing Human Semantic Navigation',
    location: 'Montréal, Canada',
    year: '2026',
    type: 'Poster',
  },
  {
    venue: 'Mila — Quebec Artificial Intelligence Institute',
    location: 'Montréal, Canada',
    year: '2026',
    type: 'Research visit',
    links: [{ label: 'mila.quebec', href: 'https://mila.quebec/' }],
  },
  // 2025
  {
    venue: 'Brain Modes 2025',
    location: 'Toronto, Canada',
    year: '2025',
    type: 'Talk',
    links: [
      {
        label: 'Recording',
        href: 'https://youtu.be/UfnNs7bVVfQ?list=PLArBKNfJxuum3IMjvqlr934_lD18mBX2j',
      },
    ],
  },
  {
    venue: 'Brazilian Society of Neuroscience and Behaviour',
    subtitle: 'Quantifying Subjective Experiences with LLMs',
    location: 'São Paulo, Brazil',
    year: '2025',
    type: 'Talk',
  },
  {
    venue: 'Stanford Graph Learning Workshop',
    subtitle: 'AgentMarket: Generative Agents in Dynamic Market Networks',
    location: 'Palo Alto, USA',
    year: '2025',
    type: 'Poster',
  },
  // 2024
  {
    venue: '10th BRAINN Congress',
    subtitle: 'Best Work Presentation',
    location: 'UNICAMP, Brazil',
    year: '2024',
    type: 'Oral presentation',
  },
  {
    venue: 'Deep Learning Course — Institute of Physics (IFUSP)',
    subtitle: 'Geometric Deep Learning section',
    location: 'São Paulo, Brazil',
    year: '2024',
    type: 'Lecturer',
    links: [
      {
        label: 'Playlist',
        href: 'https://www.youtube.com/@Hacker.SpaceIFUSP/playlists',
      },
    ],
  },
  {
    venue: 'Brain Modes 2024',
    location: 'Bilbao, Spain',
    year: '2024',
    type: 'Poster',
  },
  {
    venue: 'Organization for Human Brain Mapping (OHBM) 2024',
    location: 'Seoul, South Korea',
    year: '2024',
    type: 'Poster',
  },
];

type StructuredInvitedTalk = {
  institution: string;
  location: string;
  host: string;
  labName?: string;
  labHref?: string;
};

const invitedTalks: StructuredInvitedTalk[] = [
  {
    institution: 'University of Oxford',
    location: 'United Kingdom',
    host: 'Prof. Rui Costa',
    labName: 'NeuroAI group',
    labHref: 'https://neuralml.github.io',
  },
  {
    institution: 'Imperial College London',
    location: 'United Kingdom',
    host: 'Dr. Pedro Mediano',
  },
  {
    institution: "King's College London",
    location: 'United Kingdom',
    host: 'Dr. Emma Robinson',
    labName: 'MeTrICS Lab',
    labHref: 'https://metrics-lab.github.io/',
  },
  {
    institution: 'University of Zurich',
    location: 'Switzerland',
    host: 'Prof. Susanne Wegener & Prof. Nicolas Langer',
  },
  {
    institution: 'Yonsei University',
    location: 'South Korea',
    host: 'Prof. Byung-Hoon Kim',
    labName: 'NAIPL',
    labHref: 'https://egyptdj.notion.site/naipl',
  },
];

const isTalkType = (type: IndexEntry['type']) =>
  type === 'Talk' || type === 'Oral presentation';

const Conferences = () => {
  const entriesByYear = indexEntries.reduce<Record<string, IndexEntry[]>>(
    (acc, item) => {
      if (!acc[item.year]) acc[item.year] = [];
      acc[item.year].push(item);
      return acc;
    },
    {},
  );

  const sortedYears = Object.keys(entriesByYear).sort(
    (a, b) => Number(b) - Number(a),
  );

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <Navigation />

      <main className="flex-1 pt-24 md:pt-28 pb-8 px-6 md:px-8 animate-fade-up">
        <div className="max-w-5xl mx-auto">
          {/* Compact Editorial Header */}
          <header className="mb-10 max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint mb-2">
              Speaking &amp; Academic Visits
            </p>
            <h1 className="font-serif font-medium text-3xl md:text-4xl text-ink mb-2 leading-[1.15]">
              Conferences &amp; Talks
            </h1>
            <p className="font-serif text-base md:text-lg text-ink-muted leading-relaxed">
              Conference talks, posters, invited seminars, and research visits across neuroscience, complex systems, and AI.
            </p>
          </header>

          {/* Complete Chronological Index — Compact, Grouped by Year */}
          <section className="mb-14">
            <div className="flex items-baseline justify-between border-b border-ink/15 pb-2.5 mb-1">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                Complete Index
              </h2>
              <span className="text-xs text-ink-faint tabular-nums">
                {indexEntries.length} appearances
              </span>
            </div>

            <div className="divide-y divide-border/80">
              {sortedYears.map((year) => (
                <div
                  key={year}
                  className="py-5 grid md:grid-cols-12 gap-3 md:gap-6 items-start"
                >
                  <div className="md:col-span-2 md:sticky md:top-24">
                    <span className="font-serif text-xl md:text-2xl text-ink-faint/85 tabular-nums">
                      {year}
                    </span>
                  </div>

                  <div className="md:col-span-10 divide-y divide-border/60">
                    {entriesByYear[year].map((item, idx) => (
                      <div
                        key={`${item.venue}-${item.year}-${idx}`}
                        className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <span className="font-serif text-[16px] text-ink leading-snug">
                              {item.venue}
                            </span>
                            <span className="text-xs text-ink-faint">
                              {item.location}
                            </span>
                            {item.links &&
                              item.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group/link inline-flex items-center gap-0.5 text-[11px] font-medium text-accent editorial-underline"
                                >
                                  <span>{link.label}</span>
                                  <ArrowUpRight
                                    size={11}
                                    className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                  />
                                </a>
                              ))}
                          </div>
                          {item.subtitle && (
                            <p className="text-xs text-ink-muted leading-relaxed mt-0.5">
                              {item.subtitle}
                            </p>
                          )}
                        </div>

                        <span
                          className={`text-[11px] whitespace-nowrap flex-shrink-0 ${
                            isTalkType(item.type)
                              ? 'font-medium text-accent'
                              : 'font-serif italic text-ink-faint'
                          }`}
                        >
                          {item.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Invited Talks & Seminars — Compact Directory */}
          <section className="mb-12">
            <div className="flex items-baseline justify-between border-b border-ink/15 pb-2.5 mb-6">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                Invited Talks &amp; Seminars
              </h2>
              <span className="text-xs text-ink-faint tabular-nums">
                {invitedTalks.length} institutions
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {invitedTalks.map((talk) => (
                <div
                  key={talk.institution}
                  className="border-l border-border pl-3.5 py-0.5 hover:border-ink/40 transition-colors"
                >
                  <p className="text-[11px] text-ink-faint mb-0.5">{talk.location}</p>
                  <h3 className="font-serif text-[16px] text-ink leading-snug mb-0.5">
                    {talk.institution}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {talk.host}
                    {talk.labName && talk.labHref && (
                      <>
                        {' · '}
                        <a
                          href={talk.labHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink editorial-underline hover:text-accent"
                        >
                          {talk.labName}
                        </a>
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Recognition — Compact Single Band */}
          <section>
            <div className="border-b border-ink/15 pb-2.5 mb-3">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                Recognition
              </h2>
            </div>

            <div className="py-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-serif text-[16px] text-ink">
                  Best Work Presentation
                </span>
                <span className="text-xs text-ink-muted">
                  — 10th BRAINN Congress, UNICAMP, Brazil
                </span>
              </div>
              <span className="text-xs text-ink-faint tabular-nums">2024</span>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Conferences;
