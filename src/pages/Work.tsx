import { ArrowUpRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Work = () => {
  const scholarships = [
    {
      label: 'Undergraduate',
      href: 'https://bv.fapesp.br/en/bolsas/197807/statistical-considerations-about-the-brain-rest-state-hemodynamics-with-functional-near-infrared-spe/',
    },
    {
      label: "Master's",
      href: 'https://bv.fapesp.br/en/bolsas/211915/use-of-graph-convolutional-neural-networks-in-fmri-data-for-characterization-of-psychiatric-disorder/',
    },
    {
      label: 'Research Internship Abroad',
      href: 'https://bv.fapesp.br/en/bolsas/215745/improving-the-characterization-of-psychiatric-disorders-with-spatio-temporal-graph-convolution-neura/',
    },
    {
      label: 'AI Research Residency',
      href: 'https://www.cloudwalk.io/residency/ai/selected',
    },
  ];

  const projects = [
    {
      id: 1,
      title: 'Improving machines by cognition',
      description:
        'Is it possible to better understand complex machines using the human cognition framework? Can we develop better AI by incorporating such theories?',
      tags: ['AI', 'LLM', 'Cognition'],
      year: '2025–ongoing',
      links: [],
    },
    {
      id: 2,
      title: 'Investigating Subjective Experience with LLMs',
      description:
        'How does our introspection translate to language? Particularly, can we understand language as positions in a rich semantic space?',
      tags: ['AI', 'LLM', 'Cognition'],
      year: '2024–ongoing',
      links: ['https://osf.io/sjwm2_v1/'],
    },
    {
      id: 3,
      title: 'Querying the Psychedelic Experience',
      description:
        'To better understand the mind we may alter it. Psychedelics might be an incredible opportunity for the exploration of the cognitive, social and emotional systems. But maybe not only for humans—but also in machines.',
      tags: ['Psychedelics', 'Research'],
      year: '2024–ongoing',
      links: ['https://www.biorxiv.org/content/10.1101/2025.04.25.650509.abstract'],
    },
    {
      id: 4,
      title: 'Graph Neural Network (GNN) and Complex System Approach to the Brain Function',
      description:
        "Somehow we manage to create the conscious experience from a result of interacting components: neurons, neurotransmitters, glia, and environment. I'm continuing to fail in solving these questions, but I'm persistent as many from the field.",
      tags: ['Graph Neural Networks', 'Neuroscience', 'Complex Systems'],
      year: '2024–ongoing',
      links: [
        'https://direct.mit.edu/netn/article/doi/10.1162/netn_a_00451/128325',
        'https://www.biorxiv.org/content/10.1101/2025.04.25.650509.abstract',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <Navigation />

      <main className="flex-1 pt-28 md:pt-32 pb-8 px-6 md:px-8 animate-fade-up">
        <div className="max-w-5xl mx-auto">
          <header className="mb-12 max-w-2xl">
            <h1 className="font-serif font-medium text-3xl md:text-4xl text-ink mb-3">
              Work
            </h1>
            <p className="font-serif text-lg text-ink-muted leading-relaxed">
              Research directions, funding, and ongoing lines of inquiry.
            </p>
          </header>

          <section className="mb-14 pb-10 border-b border-border/80">
            <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-ink-faint mb-3">
              Scholarships &amp; Funding
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed mb-4">
              Awarded research scholarships in AI and Neuroscience:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {scholarships.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-medium text-ink hover:border-ink/40 hover:text-accent transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    size={12}
                    className="text-ink-faint group-hover:text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-ink-faint mb-4">
              Key Research Threads
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {projects.map((project) => (
                <article key={project.id} className="card-minimal p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-3 mb-2.5">
                      <h3 className="font-serif text-lg text-ink leading-snug">
                        {project.title}
                      </h3>
                      <span className="text-[11px] text-ink-faint whitespace-nowrap tabular-nums pt-1">
                        {project.year}
                      </span>
                    </div>

                    <p className="text-sm text-ink-muted leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 bg-subtle text-ink-muted text-[11px] rounded-full border border-border/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.links.length > 0 && (
                      <div className="pt-3 border-t border-border/60 flex flex-col gap-1.5">
                        {project.links.map((href, idx) => (
                          <a
                            key={idx}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1 text-xs text-ink-muted hover:text-accent transition-colors break-all"
                          >
                            <span>{href}</span>
                            <ArrowUpRight size={12} className="flex-shrink-0" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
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

export default Work;
