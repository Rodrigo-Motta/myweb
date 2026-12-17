import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { withBasePath } from '../utils/assetPath';

type LogoItem = {
  src: string;
  alt: string;
  className?: string;
};

type SubRole = {
  title: string;
  period: string;
  bullets: string[];
};

type TrajectoryItem = {
  id: string;
  institution: string;
  role: string;
  period: string;
  location: string;
  meta?: string;
  logos: LogoItem[];
  active?: boolean;
  bullets?: string[];
  subRoles?: SubRole[];
  advisors?: string;
};

const items: TrajectoryItem[] = [
  {
    id: 'cloudwalk',
    institution: 'CloudWalk, Inc.',
    role: 'Senior Research Data Scientist',
    period: 'May 2025 – Present',
    location: 'São Paulo, Brazil',
    logos: [
      {
        src: withBasePath('logos/cloudwalk.svg'),
        alt: 'CloudWalk',
        className: 'h-6 w-auto',
      },
    ],
    active: true,
    subRoles: [
      {
        title: 'Senior Research Data Scientist',
        period: 'Aug 2026 – Present',
        bullets: [
          'Building and managing a healthy credit portfolio using advanced machine learning, financial foundation models, and agentic pipelines.',
        ],
      },
      {
        title: 'Research Data Scientist · Residency Inaugural Cohort',
        period: 'May 2025 – Jul 2026',
        bullets: [
          'Built a self-healing multi-agent system powering an autonomous vending machine operating in production with near-zero human intervention for over a year.',
          'Led research fine-tuning LLMs with altered states of consciousness data to study creativity and shifts in internal representations.',
          'Developed psychometric evaluation frameworks for LLMs and AI agents, assessing psychological traits beyond standard task benchmarks.',
          'Collaborated on post-training pipelines and datasets for humanoid robotics foundation models (huggingface.co/cloudwalk-research).',
        ],
      },
    ],
  },
  {
    id: 'kcl',
    institution: "King's College London",
    role: 'Visiting Researcher',
    period: 'Jun 2024 – Mar 2025',
    location: 'London, United Kingdom',
    logos: [
      {
        src: withBasePath('logos/kcl.png'),
        alt: "King's College London",
        className: 'h-8 w-auto rounded-[2px]',
      },
    ],
    bullets: [
      'Awarded a research fellowship for AI in neuroimaging at the MeTrICS Lab (Dept. of Biomedical Engineering & Imaging Sciences).',
      'Trained Spatial-Temporal Graph Neural Networks (ST-GNNs) on multi-GPU clusters to classify and characterize psychiatric disorders from a large Brazilian fMRI cohort.',
      'Quantified multi-network brain connectivity contributions to predict psychiatric symptom dimensions; published first-author paper in Network Neuroscience (MIT Press).',
    ],
    advisors: 'Advisors: Dr. Emma Robinson (KCL) & Dr. Walter Pinaya (KCL & Hologen UK)',
  },
  {
    id: 'ufabc',
    institution: 'UFABC · FAPESP',
    role: 'M.Sc. in Cognitive Neuroscience',
    period: 'Sep 2023 – Mar 2025',
    location: 'São Paulo, Brazil',
    meta: 'GPA 4.0 / 4.0',
    logos: [
      {
        src: withBasePath('logos/ufabc.png'),
        alt: 'UFABC',
        className: 'h-9 w-auto',
      },
      {
        src: withBasePath('logos/fapesp.png'),
        alt: 'FAPESP',
        className: 'h-5 w-auto',
      },
    ],
    bullets: [
      'Thesis: “A Graph Neural Network Approach to Investigate Brain Critical States” — published as a first-author paper in Network Neuroscience (MIT Press).',
      'Developed PyTorch GNNs and benchmarked boosting, MLP, and CNN baselines on large-scale fMRI cohorts for clinical interpretability.',
      'Identified functional connectivity biomarkers of sub-acute Ayahuasca effects; presented results at OHBM 2024 (Seoul) and Brain Modes 2024 (Bilbao).',
    ],
    advisors: 'Advisor: Prof. João Ricardo Sato (UFABC) · Co-Advisor: Dr. Walter Pinaya (KCL)',
  },
  {
    id: 'artefact',
    institution: 'Artefact',
    role: 'Data Scientist',
    period: 'Aug 2022 – Sep 2023',
    location: 'São Paulo, Brazil',
    logos: [
      {
        src: withBasePath('logos/artefact.svg'),
        alt: 'Artefact',
        className: 'h-16 w-auto -my-5 mix-blend-multiply',
      },
    ],
    bullets: [
      'Developed and deployed an executive-adopted forecasting model across North American tire SKUs to quantify external market factors.',
      'Built end-to-end pipelines on Azure Databricks using classical, Deep Learning, and Bayesian models alongside international consulting and engineering teams.',
      'Led Data Science meetups and presented at Artefact Data Science Journal Clubs.',
    ],
  },
  {
    id: 'unicamp',
    institution: 'UNICAMP · BRAINN',
    role: 'Undergraduate Researcher',
    period: 'Aug 2021 – Jul 2022',
    location: 'São Paulo, Brazil',
    logos: [
      {
        src: withBasePath('logos/unicamp.webp'),
        alt: 'UNICAMP',
        className: 'h-9 w-auto',
      },
      {
        src: withBasePath('logos/fapesp.png'),
        alt: 'FAPESP',
        className: 'h-5 w-auto',
      },
    ],
    bullets: [
      'FAPESP scholar at the Brazilian Institute for Neuroscience and Neurotechnology (BRAINN), focusing on complex systems and signal processing.',
      'Built automated Python time-series preprocessing pipelines and applied graph theory and Ising Model analysis to study macroscopic brain dynamics from fNIRS.',
      'Presented at the USP International Symposium of Undergraduate Research.',
    ],
    advisors: 'Advisor: Prof. Rickson Coelho Mesquita (UNICAMP & Univ. of Birmingham)',
  },
  {
    id: 'usp',
    institution: 'University of São Paulo (USP)',
    role: 'B.Sc. in Physics',
    period: '2019 – 2022',
    location: 'São Paulo, Brazil',
    meta: 'GPA 8.6 / 10 · Top 15%',
    logos: [
      {
        src: withBasePath('logos/usp.png'),
        alt: 'USP',
        className: 'h-8 w-auto mix-blend-multiply',
      },
    ],
    bullets: [
      'Data Science Coordinator @ Hackerspace.IFUSP — organized seminars and open courses in data science, machine learning, and computational physics.',
    ],
  },
];

const Trajectory = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  return (
    <section className="mt-14 pt-10 border-t border-ink/15" aria-label="Trajectory">
      <div className="flex items-baseline justify-between pb-2.5 border-b border-ink/15 mb-2">
        <h2 className="font-serif text-2xl font-medium text-ink">
          Trajectory
        </h2>
        <span className="text-[11px] text-ink-faint">
          Hover or tap an entry for details
        </span>
      </div>

      <div className="divide-y divide-border/80">
        {items.map((item) => {
          const isOpen = hoveredId === item.id || pinnedId === item.id;

          return (
            <article
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
              onClick={() => setPinnedId((prev) => (prev === item.id ? null : item.id))}
              className={`cursor-pointer rounded-xl transition-all duration-300 -mx-3 px-3 ${
                isOpen
                  ? 'bg-surface border border-border/90 shadow-[0_6px_24px_-12px_rgba(26,25,23,0.12)] my-2 py-4'
                  : 'border border-transparent py-3 hover:bg-subtle/35'
              }`}
            >
              {/* Compact Row (always visible) */}
              <div className="grid md:grid-cols-12 gap-2 md:gap-5 items-center">
                {/* Period */}
                <div className="md:col-span-3 flex items-center gap-2 text-xs text-ink-faint tabular-nums">
                  {item.active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 flex-shrink-0" />
                  )}
                  <span>{item.period}</span>
                </div>

                {/* Role & Institution (balanced like LinkedIn) */}
                <div className="md:col-span-6">
                  <h3 className="font-serif text-[16.5px] font-medium text-ink leading-snug">
                    {item.role}
                  </h3>
                  <p className="text-[13px] text-ink-muted mt-0.5">
                    <span>{item.institution}</span>
                    <span className="text-border mx-1.5">·</span>
                    <span className="text-ink-faint text-xs">{item.location}</span>
                  </p>
                </div>

                {/* Logos + Expand indicator */}
                <div className="md:col-span-3 flex items-center md:justify-end gap-3.5 pt-1 md:pt-0">
                  <div className="flex items-center gap-3">
                    {item.logos.map((logo) => (
                      <img
                        key={logo.alt}
                        src={logo.src}
                        alt={logo.alt}
                        className={`${logo.className ?? 'h-7 w-auto'} object-contain transition-opacity duration-200 ${
                          isOpen ? 'opacity-100' : 'opacity-85'
                        }`}
                      />
                    ))}
                  </div>
                  <ChevronDown
                    size={14}
                    className={`flex-shrink-0 text-ink-faint transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-ink' : ''
                    }`}
                  />
                </div>
              </div>

              {/* Smooth Hover / Click Expanded Details */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pt-4 mt-3.5 border-t border-border/70 md:grid md:grid-cols-12 md:gap-5">
                    <div className="md:col-span-3 text-[11px] text-ink-faint space-y-1 mb-2 md:mb-0">
                      <p>{item.location}</p>
                      {item.meta && (
                        <p className="font-medium text-accent">{item.meta}</p>
                      )}
                    </div>

                    <div className="md:col-span-9 space-y-3">
                      {item.subRoles &&
                        item.subRoles.map((sub) => (
                          <div key={sub.title}>
                            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                              <span className="text-xs font-medium text-ink">
                                {sub.title}
                              </span>
                              <span className="text-[11px] text-ink-faint tabular-nums">
                                {sub.period}
                              </span>
                            </div>
                            <ul className="space-y-1.5 text-xs text-ink-muted leading-relaxed">
                              {sub.bullets.map((b, idx) => (
                                <li key={idx} className="pl-3 relative before:content-['·'] before:absolute before:left-0 before:text-ink-faint">
                                  {b}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}

                      {item.bullets && (
                        <ul className="space-y-1.5 text-xs text-ink-muted leading-relaxed">
                          {item.bullets.map((b, idx) => (
                            <li key={idx} className="pl-3 relative before:content-['·'] before:absolute before:left-0 before:text-ink-faint">
                              {b}
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.advisors && (
                        <p className="text-[11px] text-ink-faint pt-1">
                          {item.advisors}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Trajectory;
