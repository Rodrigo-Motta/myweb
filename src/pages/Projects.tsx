import { ArrowUpRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { withBasePath } from '../utils/assetPath';

type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  status: string;
  images?: string[];
  imageAlt?: string;
  links?: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    id: 1,
    title: 'Visual Language Action Models for Humanoids',
    description:
      "I've been collaborating with the CloudWalk Robotics Lab on post-training of Visual Language Action (VLA) models for humanoids. You can check some of the model checkpoints and datasets on Hugging Face.",
    tags: ['Robotics', 'VLA', 'Post-training'],
    status: 'Ongoing',
    images: [withBasePath('robot.png')],
    imageAlt: 'Visual Language Action model for humanoids',
    links: [
      {
        label: 'huggingface.co/cloudwalk-research',
        href: 'https://huggingface.co/cloudwalk-research',
      },
    ],
  },
  {
    id: 2,
    title: 'Self-Healing Multi-Agent Systems',
    description:
      'I led a team on self-healing multi-agentic systems for auto research and for a self-driven vending machine, which is in production, making money, and requires almost no human in the loop — just to fill the products inside of it.',
    tags: ['Multi-Agent', 'Self-Healing', 'Production'],
    status: 'In production',
    images: [withBasePath('vending_1.jpeg'), withBasePath('vending_2.jpeg')],
    imageAlt: 'Self-driven vending machine',
  },
  {
    id: 3,
    title: 'Do Machines Trip? Inducing Altered States in LLMs',
    description:
      "Can we artificially induce an altered state of consciousness (ASC) — like those triggered by psychedelics such as LSD — within Large Language Models? By prompting and fine-tuning with psychedelic-oriented data (ASC questionnaires and Reddit trip reports), I aim to create a measurable shift in the model's internal processes and embedding representations. Drawing on the entropic brain hypothesis (increased entropy in neural activity as a biomarker of altered consciousness), I compare the LLM with resting-state fMRI of the brain under LSD and placebo — the first work to connect artificially induced altered states in AI to the entropic brain framework.",
    tags: ['LLMs', 'Psychedelics', 'fMRI', 'Entropy'],
    status: 'Done',
    images: [withBasePath('cw_residency.jpeg')],
    imageAlt: 'AI Research Residency',
    links: [
      {
        label: 'cloudwalk.io/residency/ai/selected',
        href: 'https://www.cloudwalk.io/residency/ai/selected',
      },
    ],
  },
];

const statusDotClass = (status: string) => {
  const lower = status.toLowerCase();
  if (lower.includes('production')) return 'bg-emerald-600/80';
  if (lower.includes('ongoing')) return 'bg-amber-600/80';
  return 'bg-ink-faint';
};

const Projects = () => {
  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <Navigation />

      <main className="flex-1 pt-28 md:pt-36 pb-12 px-6 md:px-8 animate-fade-up">
        <div className="max-w-5xl mx-auto">
          <header className="mb-14 max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint mb-3">
              Selected Work
            </p>
            <h1 className="font-serif font-medium text-3xl md:text-5xl text-ink mb-4 leading-[1.15]">
              Side Projects
            </h1>
            <p className="font-serif text-lg md:text-[19px] text-ink-muted leading-relaxed">
              Applied and exploratory projects across robotics, autonomous multi-agent systems, and cognitive AI.
            </p>
          </header>

          <div className="divide-y divide-border/80 border-t border-b border-border/80">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className="py-10 md:py-12 grid md:grid-cols-12 gap-7 md:gap-10 items-start group"
              >
                {/* Visual showcase */}
                {project.images && project.images.length > 0 && (
                  <div className="md:col-span-5 rounded-xl border border-border/80 bg-surface p-2 overflow-hidden">
                    {project.images.length === 1 ? (
                      <div className="w-full aspect-[4/3] rounded-lg bg-subtle/70 flex items-center justify-center overflow-hidden">
                        <img
                          src={project.images[0]}
                          alt={project.imageAlt}
                          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-1.5 w-full aspect-[4/3] rounded-lg overflow-hidden">
                        {project.images.map((src, idx) => (
                          <div key={idx} className="h-full w-full overflow-hidden bg-subtle">
                            <img
                              src={src}
                              alt={project.imageAlt}
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                              loading="lazy"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Editorial Content */}
                <div className="md:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="font-serif text-xs text-ink-faint tabular-nums">
                        0{index + 1}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${statusDotClass(project.status)}`}
                        />
                        {project.status}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl md:text-[26px] text-ink leading-snug mb-3">
                      {project.title}
                    </h2>

                    <p className="text-sm text-ink-muted leading-[1.75] mb-5">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/60">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 bg-subtle text-ink-muted text-[11px] rounded-full border border-border/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.links && project.links.length > 0 && (
                      <div className="flex flex-wrap gap-4">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-center gap-1 text-xs font-medium text-ink editorial-underline hover:text-accent"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight
                              size={13}
                              className="flex-shrink-0 text-ink-faint transition-transform duration-200 group-hover/link:text-accent group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
