import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const PublicationPreview = () => {
  const selectedPublications = [
    {
      id: 2,
      title:
        'Characterizing Human Semantic Navigation in Concept Production as Trajectories in Embedding Space',
      authors:
        'Felipe D. Toro-Hernández*, Jesuino Vieira Filho*, Rodrigo M. Cabral-Carvalho* (equal contribution)',
      journal: 'ICLR',
      year: '2026',
      doi: 'https://doi.org/10.48550/arXiv.2602.05971',
    },
    {
      id: 1,
      title:
        'A graph neural network approach to investigate brain critical states over neurodevelopment',
      authors: 'R. Cabral-Carvalho, Walter H. L. Pinaya, João R. Sato',
      journal: 'Network Neuroscience',
      year: '2025',
      doi: 'https://doi.org/10.1162/netn_a_00451',
    },
    {
      id: 3,
      title:
        'Ayahuasca Shifts Brain Dynamics Toward Higher Entropy: Persistent Elevation of Ising Temperature Correlates with Acute Subjective Effects',
      authors:
        'R. Cabral-Carvalho, Fernanda Palhano-Fontes, Draulio B. Araujo, João R. Sato',
      journal: 'bioRxiv',
      year: '2025',
      doi: 'https://doi.org/10.1101/2025.04.25.650509',
    },
    {
      id: 5,
      title:
        'Inferences on the Watts-Strogatz Model: A Study on Brain Functional Connectivity',
      authors:
        'Allan Falconi-Souto, Rodrigo M Cabral-Carvalho, André Fujita, João Ricardo Sato',
      journal: 'Neuroinformatics (Springer)',
      year: '2025',
      doi: 'https://link.springer.com/article/10.1007/s12021-025-09756-z',
    },
  ];

  return (
    <section className="py-8 md:py-10 px-6 md:px-8 border-t border-border/70">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-ink/15 mb-1">
          <h2 className="font-serif text-xl md:text-2xl font-medium text-ink">
            Selected Publications
          </h2>
          <Link
            to="/publication"
            className="group inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
          >
            <span>All publications</span>
            <ArrowRight
              size={13}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="divide-y divide-border/80">
          {selectedPublications.map((publication, index) => (
            <a
              key={publication.id}
              href={publication.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-3 md:py-3.5 grid md:grid-cols-12 gap-1 md:gap-5 items-baseline transition-colors hover:bg-subtle/40 -mx-3 px-3 rounded-lg"
            >
              <div className="md:col-span-3 flex items-baseline gap-2.5">
                <span className="font-serif text-xs text-ink-faint tabular-nums">
                  0{index + 1}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
                  {publication.journal} · {publication.year}
                </span>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-serif text-[16px] md:text-[17px] text-ink leading-snug mb-0.5 group-hover:text-accent transition-colors">
                  {publication.title}
                </h3>
                <p
                  className="text-xs text-ink-faint leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: publication.authors.replace(
                      /Cabral-Carvalho/g,
                      '<span class="text-ink font-medium">Cabral-Carvalho</span>',
                    ),
                  }}
                />
              </div>

              <div className="hidden md:flex md:col-span-1 justify-end">
                <ArrowUpRight
                  size={14}
                  className="text-ink-faint transition-all duration-200 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PublicationPreview;
