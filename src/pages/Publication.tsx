import { ArrowUpRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

type Publication = {
  id: number;
  title: string;
  authors: string;
  journal: string;
  year: string;
  doi: string;
  featured?: boolean;
};

const PublicationPage = () => {
  const items: Publication[] = [
    {
      id: 2,
      title:
        'Characterizing Human Semantic Navigation in Concept Production as Trajectories in Embedding Space',
      authors:
        'Felipe D. Toro-Hernández*, Jesuino Vieira Filho*, Rodrigo M. Cabral-Carvalho* (equal contribution)',
      journal: 'International Conference on Learning Representations (ICLR)',
      year: '2026',
      doi: 'https://doi.org/10.48550/arXiv.2602.05971',
      featured: true,
    },
    {
      id: 1,
      title:
        'A graph neural network approach to investigate brain critical states over neurodevelopment',
      authors: 'R. Cabral-Carvalho, Walter H. L. Pinaya, João R. Sato',
      journal: 'Network Neuroscience (MIT Press)',
      year: '2025',
      doi: 'https://doi.org/10.1162/netn_a_00451',
      featured: true,
    },
    {
      id: 7,
      title:
        'RCWT: Measuring Task-Budget Displacement from Coordination Content in LLM Calls',
      authors: 'Brenda Lelis, Rodrigo Cabral-Carvalho',
      journal: 'arXiv:2607.12216',
      year: '2026',
      doi: 'https://doi.org/10.48550/arXiv.2607.12216',
    },
    {
      id: 6,
      title:
        'Comparing Semantic Navigation in Humans and Large Language Models using Natural Language Processing',
      authors:
        'Gabriel Paris-Colombo, Rodrigo M Cabral-Carvalho, Felipe D Toro-Hernández',
      journal:
        'Proceedings of the Annual Meeting of the Cognitive Science Society, 48(0)',
      year: '2026',
      doi: 'https://doi.org/10.48550/arXiv.2607.12195',
    },
    {
      id: 5,
      title:
        'Inferences on the Watts-Strogatz Model: A Study on Brain Functional Connectivity',
      authors:
        'Allan Falconi-Souto, Rodrigo M Cabral-Carvalho, André Fujita, João Ricardo Sato',
      journal: 'Neuroinformatics, 23(4):57 · Springer US',
      year: '2025',
      doi: 'https://link.springer.com/article/10.1007/s12021-025-09756-z',
    },
    {
      id: 3,
      title:
        'Ayahuasca Shifts Brain Dynamics Toward Higher Entropy: Persistent Elevation of Ising Temperature Correlates with Acute Subjective Effects',
      authors:
        'R. Cabral-Carvalho, Fernanda Palhano-Fontes, Draulio B. Araujo, João R. Sato',
      journal: 'bioRxiv 2025.04.25.650509',
      year: '2025',
      doi: 'https://doi.org/10.1101/2025.04.25.650509',
    },
    {
      id: 4,
      title:
        'Self-report measures of subjective time: An overview of existing measures and their semantic similarities',
      authors: 'Bonifácio, T. A. S., Cabral-Carvalho, R., & Cravo, A.',
      journal: 'PsyArXiv',
      year: '2024',
      doi: 'https://doi.org/10.31234/osf.io/sjwm2',
    },
  ];

  const featuredItems = items.filter((item) => item.featured);
  const regularItems = items.filter((item) => !item.featured);

  const highlightAuthor = (authors: string) =>
    authors.replace(
      /Cabral-Carvalho/g,
      '<span class="text-ink font-medium">Cabral-Carvalho</span>',
    );

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <Navigation />

      <main className="flex-1 pt-28 md:pt-36 pb-12 px-6 md:px-8 animate-fade-up">
        <div className="max-w-5xl mx-auto">
          <header className="mb-16 max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint mb-3">
              Research Output
            </p>
            <h1 className="font-serif font-medium text-3xl md:text-5xl text-ink mb-4 leading-[1.15]">
              Publications
            </h1>
            <p className="font-serif text-lg md:text-[19px] text-ink-muted leading-relaxed">
              Academic papers and preprints spanning artificial intelligence, complex systems, and neuroscience.
            </p>
          </header>

          {/* Highlighted publications */}
          {featuredItems.length > 0 && (
            <section className="mb-16">
              <div className="flex items-baseline justify-between border-b border-ink/15 pb-3 mb-6">
                <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                  Highlights
                </h2>
                <span className="text-xs text-ink-faint tabular-nums">
                  {featuredItems.length} selected
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {featuredItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group card-minimal p-6 md:p-7 flex flex-col justify-between bg-surface"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-accent">
                          {item.journal} · {item.year}
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="flex-shrink-0 text-ink-faint transition-all duration-200 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                      <h3 className="font-serif text-[20px] text-ink leading-snug mb-3 group-hover:text-accent transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className="text-xs text-ink-faint leading-relaxed pt-3 border-t border-border/60"
                      dangerouslySetInnerHTML={{ __html: highlightAuthor(item.authors) }}
                    />
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* All other publications */}
          <section>
            <div className="flex items-baseline justify-between border-b border-ink/15 pb-3 mb-2">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                Articles &amp; Preprints
              </h2>
              <span className="text-xs text-ink-faint tabular-nums">
                {regularItems.length} works
              </span>
            </div>

            <div className="divide-y divide-border/80">
              {regularItems.map((item) => (
                <article key={item.id} className="py-6 group">
                  <a
                    href={item.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                  >
                    <div className="md:col-span-2">
                      <span className="font-serif text-base text-ink-faint tabular-nums">
                        {item.year}
                      </span>
                    </div>
                    <div className="md:col-span-9">
                      <h3 className="font-serif text-[19px] text-ink leading-snug mb-1.5 group-hover:text-accent transition-colors">
                        {item.title}
                      </h3>
                      <p
                        className="text-xs text-ink-muted leading-relaxed mb-1"
                        dangerouslySetInnerHTML={{ __html: highlightAuthor(item.authors) }}
                      />
                      <p className="text-xs text-ink-faint">{item.journal}</p>
                    </div>
                    <div className="md:col-span-1 flex md:justify-end mt-1 md:mt-0">
                      <ArrowUpRight
                        size={15}
                        className="text-ink-faint transition-all duration-200 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PublicationPage;
