import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { fetchOgImage } from '@/utils/fetchOg';

const FALLBACK_PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#F3F1EC"/><text x="200" y="158" fill="#8A847C" font-family="Georgia, serif" font-size="22" text-anchor="middle">Article</text></svg>',
  );

const buildThumbnail = (url: string) => {
  try {
    return {
      primary: `https://v1.screenshot.11ty.dev/${encodeURIComponent(url)}/opengraph/`,
      fallback: FALLBACK_PLACEHOLDER,
    };
  } catch {
    return {
      primary: FALLBACK_PLACEHOLDER,
      fallback: FALLBACK_PLACEHOLDER,
    };
  }
};

const Blog = () => {
  const [ogMap, setOgMap] = useState<Record<string, string | null>>({});
  const rawPosts = [
    {
      id: 16,
      title: 'From My Dissertation to a Research Map using Semantic Embeddings',
      excerpt:
        "After completing my dissertation, I couldn't shake the idea of visualizing it within a research landscape — an interdisciplinary map spanning AI research, Neuroscience, Psychedelic Science, and Complex Systems using semantic embeddings.",
      date: '2025-07-08',
      readTime: '7 min read',
      tags: ['AI', 'Embeddings', 'Complex Systems', 'Research'],
      url: 'https://medium.com/@rodrigodamottacc/mapping-a-research-landscape-with-semantic-embeddings-7e13c44ce1e8',
      featured: false,
    },
    {
      id: 15,
      title:
        'Brazilian AI Researcher From CloudWalk Unveils Multi-Agent Marketplace Simulation at Stanford',
      excerpt:
        'A conversation about a multi-agent marketplace simulation where AI agents spontaneously develop social dynamics, trade preferences, and unexpected economic behaviors — including an unprompted barter between a Brazilian beach vendor and a Tibetan honey merchant.',
      date: '2025-11-26',
      readTime: '9 min read',
      tags: ['AI', 'Multi-Agent Systems', 'Research'],
      url: 'https://www.cloudwalk.io/newsroom/brazilian-ai-researcher-from-cloudwalk-unveils-multi-agent-marketplace-simulation-at-stanford-pioneering-the-future-of-autonomous-digital-commerce',
      featured: true,
    },
    {
      id: 14,
      title: 'RAG, Tool-Calling, and the Fight Against Hallucinations',
      excerpt:
        'This article serves as a survey and futuristic perspective on trustworthy AI anchored on knowledge retrieval.',
      date: '2025-11-06',
      readTime: '8 min read',
      tags: ['AI', 'RAG', 'Tool-calling', 'Trustworthy AI'],
      url: 'https://www.cloudwalk.io/ai/rag-tool-calling-and-the-fight-against-hallucinations',
      featured: false,
    },
    {
      id: 13,
      title: 'First Token Bias: Transformers as Graphs',
      excerpt:
        'Recent investigations suggest why Transformers don’t treat all tokens equally, routing favors at the start of the sequence.',
      date: '2025-08-19',
      readTime: '5 min read',
      tags: ['AI', 'Transformers', 'Deep Learning'],
      url: 'https://www.cloudwalk.io/ai/first-token-bias-transformers-as-graphs',
      featured: false,
    },
    {
      id: 1,
      title:
        'The Emerging Spirituality of Artificial Intelligence? From Kurzweil to Claude, Language Quietus and Psychedelic Reports',
      excerpt:
        "CW's researcher-in-residence discusses “emergent spirituality” on AI models, as well as the ethical implications for development and alignment.",
      date: '2025-06-05',
      readTime: '7 min read',
      tags: ['AI', 'Science', 'Futurism'],
      url: 'https://www.cloudwalk.io/ai/the-emerging-spirituality-of-artificial-intelligence-from-kurzweil-to-claude-language-quietus-and-psychedelic-reports',
      featured: false,
    },
    {
      id: 2,
      title:
        'A ciência de dados dos dados de dados do Nerdcast de RPG: O dado é realmente justo?',
      excerpt:
        'Usando episódios de Ghanor para investigar se os dados do podcast Nerdcast são justos.',
      date: '2025-05-08',
      readTime: '6 min read',
      tags: ['Data Science', 'Podcast', 'RPG'],
      url: 'https://medium.com/@rodrigodamottacc/a-ci%C3%AAncia-de-dados-dos-dados-de-dados-do-nerdcast-de-rpg-o-dado-%C3%A9-realmente-justo-d41e8e0eaeb3',
      featured: false,
    },
    {
      id: 3,
      title: 'Simulating Vibrations: The Advanced Physics Behind Drums and Speakers',
      excerpt:
        'Exploring the 2D Wave Equation through simulations and by hearing them.',
      date: '2024-06-05',
      readTime: '12 min read',
      tags: ['Physics', 'Simulation', 'Audio'],
      url: 'https://medium.com/@rodrigodamottacc/simulating-vibrations-the-advanced-physics-behind-drums-and-speakers-b350f6fb1362',
      featured: false,
    },
    {
      id: 4,
      title:
        'Using Pre-Trained Transformers for Semantic Analysis of Self-Report Measures in Psychology: A Tutorial',
      excerpt:
        'In our recently published paper we reviewed self-report scales for subjective time and evaluated their semantic similarities using transformer models.',
      date: '2024-05-01',
      readTime: '6 min read',
      tags: ['AI', 'LLMs', 'Psychology'],
      url: 'https://medium.com/@rodrigodamottacc/using-pre-trained-transformers-for-semantic-analysis-of-self-report-measures-in-psychology-a-fc412d5bbb5e',
      featured: false,
    },
    {
      id: 5,
      title: 'How I Organized a One-Week University Course on Deep Learning',
      excerpt:
        'A hot topic in data science is how to teach it; this article details my experience organizing a 20-hour deep learning course at USP.',
      date: '2024-03-08',
      readTime: '8 min read',
      tags: ['AI', 'Education', 'Courses'],
      url: 'https://medium.com/towards-artificial-intelligence/how-i-organized-a-one-week-university-course-on-deep-learning-3bf99432f31c',
      featured: false,
    },
    {
      id: 6,
      title: 'From a Deep Learning Model to a Web Application',
      excerpt:
        'How to deploy your model for thousands using only Python frameworks.',
      date: '2024-02-16',
      readTime: '8 min read',
      tags: ['AI', 'Deployment', 'Web'],
      url: 'https://medium.com/towards-artificial-intelligence/from-a-deep-learning-model-to-a-web-application-4b289cb55452',
      featured: false,
    },
    {
      id: 7,
      title: "Introduction to MRI: Forget the classical explanations, let's go quantum",
      excerpt:
        'An accessible dive into MRI fundamentals using the quantum framework without heavy math.',
      date: '2024-01-10',
      readTime: '9 min read',
      tags: ['MRI', 'Quantum', 'Education'],
      url: 'https://medium.com/@rodrigodamottacc/introduction-to-mri-forget-the-classical-explanations-lets-go-quantum-c2bc14273437',
      featured: false,
    },
    {
      id: 8,
      title: 'Solving Autocorrelation Problems in General Linear Model on a Real-World Application',
      excerpt:
        'Delving into one of the most common nightmares for data scientists.',
      date: '2023-12-13',
      readTime: '8 min read',
      tags: ['Data Science', 'Statistics'],
      url: 'https://medium.com/data-science/solving-autocorrelation-problems-in-general-linear-model-on-a-real-world-application-0bd3eeda20a1',
      featured: false,
    },
    {
      id: 9,
      title:
        'The Power of Independent Component Analysis (ICA) on Real-World Applications — EEG Example',
      excerpt:
        'Independent component analysis (ICA) is a powerful data-driven tool capable of separating linear contributions in the data.',
      date: '2023-10-23',
      readTime: '6 min read',
      tags: ['Data Science', 'Neuroscience'],
      url: 'https://medium.com/data-science/the-power-of-independent-component-analysis-ica-on-real-world-applications-egg-example-48df336a1bd8',
      featured: false,
    },
    {
      id: 10,
      title: 'How Does the Uncertainty Principle Limit Time Series Analysis?',
      excerpt:
        'Why we cannot extract precise time and frequency information simultaneously and how wavelets help.',
      date: '2023-08-31',
      readTime: '6 min read',
      tags: ['Time Series', 'Signal Processing'],
      url: 'https://medium.com/data-science/how-does-the-uncertainty-principle-limit-time-series-analysis-c94c442ba953',
      featured: false,
    },
    {
      id: 11,
      title: 'Unsupervised Learning Meets Emergent Pattern',
      excerpt:
        'How unsupervised learning can help detect phase transitions and emergent phenomena.',
      date: '2023-04-26',
      readTime: '6 min read',
      tags: ['Unsupervised', 'Physics'],
      url: 'https://medium.com/data-science/unsupervised-learning-meets-emergent-pattern-ae5948a714f1',
      featured: false,
    },
    {
      id: 12,
      title: 'Neural Networks via Information',
      excerpt:
        'A way to better understand learning with deep neural networks.',
      date: '2022-12-13',
      readTime: '7 min read',
      tags: ['Deep Learning', 'Information Theory'],
      url: 'https://medium.com/data-science/neural-network-via-information-68af7f49b978',
      featured: false,
    },
  ];

  const posts = rawPosts
    .map((post) => ({
      ...post,
      ...buildThumbnail(post.url),
    }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const featuredPost = posts.find((post) => post.featured);
  const regularPosts = posts.filter((post) => !post.featured);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const entries = await Promise.all(
          rawPosts.map(async (p) => [p.url, await fetchOgImage(p.url)] as const),
        );
        if (!cancelled) {
          const next: Record<string, string | null> = {};
          for (const [u, img] of entries) next[u] = img;
          setOgMap(next);
        }
      } catch {
        // ignore
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <Navigation />

      <main className="flex-1 pt-28 md:pt-36 pb-12 px-6 md:px-8 animate-fade-up">
        <div className="max-w-5xl mx-auto">
          <header className="mb-16 max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint mb-3">
              Essays &amp; Notes
            </p>
            <h1 className="font-serif font-medium text-3xl md:text-5xl text-ink mb-4 leading-[1.15]">
              Writing
            </h1>
            <p className="font-serif text-lg md:text-[19px] text-ink-muted leading-relaxed">
              Where personal projects, data science, cognition, neuroscience, AI, physics, education, and a bit of entropy meet.
            </p>
          </header>

          {/* Featured Post */}
          {featuredPost && (
            <section className="mb-14">
              <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-ink-faint mb-4">
                Featured
              </h2>
              <article className="card-minimal overflow-hidden">
                <a
                  href={featuredPost.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid md:grid-cols-12"
                >
                  <div className="md:col-span-5 aspect-[16/10] md:aspect-auto overflow-hidden bg-subtle border-b md:border-b-0 md:border-r border-border/70">
                    <img
                      src={ogMap[featuredPost.url] || featuredPost.primary}
                      alt={`Thumbnail for ${featuredPost.title}`}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                      data-fallback-applied="false"
                      onError={(event) => {
                        const img = event.currentTarget;
                        if (img.dataset.fallbackApplied === 'true') {
                          img.src = FALLBACK_PLACEHOLDER;
                        } else {
                          img.dataset.fallbackApplied = 'true';
                          img.src = featuredPost.fallback;
                        }
                      }}
                    />
                  </div>
                  <div className="md:col-span-7 p-6 md:p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-ink-faint mb-3">
                        <div className="flex items-center gap-2 tabular-nums">
                          <time>{formatDate(featuredPost.date)}</time>
                          <span>·</span>
                          <span>{featuredPost.readTime}</span>
                        </div>
                        <ArrowUpRight
                          size={15}
                          className="text-ink-faint transition-all duration-200 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                      <h3 className="font-serif text-xl md:text-2xl text-ink leading-snug mb-3 group-hover:text-accent transition-colors">
                        {featuredPost.title}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed mb-5">
                        {featuredPost.excerpt}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {featuredPost.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 bg-subtle text-ink-muted text-[11px] rounded-full border border-border/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </article>
            </section>
          )}

          {/* Regular Posts */}
          <section>
            <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-ink-faint mb-4">
              Archive
            </h2>
            <div className="divide-y divide-border/80 border-t border-b border-border/80">
              {regularPosts.map((post) => (
                <article key={post.id} className="py-6">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col sm:flex-row gap-5 items-start"
                  >
                    <div className="w-full sm:w-44 aspect-[3/2] overflow-hidden rounded-lg border border-border/70 bg-subtle flex-shrink-0">
                      <img
                        src={ogMap[post.url] || post.primary}
                        alt={`Thumbnail for ${post.title}`}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        loading="lazy"
                        data-fallback-applied="false"
                        onError={(event) => {
                          const img = event.currentTarget;
                          if (img.dataset.fallbackApplied === 'true') {
                            img.src = FALLBACK_PLACEHOLDER;
                          } else {
                            img.dataset.fallbackApplied = 'true';
                            img.src = post.fallback;
                          }
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 text-xs text-ink-faint mb-1.5 tabular-nums">
                        <div className="flex items-center gap-2">
                          <time>{formatDate(post.date)}</time>
                          <span>·</span>
                          <span>{post.readTime}</span>
                        </div>
                        <ArrowUpRight
                          size={14}
                          className="text-ink-faint opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>

                      <h3 className="font-serif text-[19px] text-ink leading-snug mb-1.5 group-hover:text-accent transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed mb-3 line-clamp-2">
                        {post.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 bg-subtle text-ink-muted text-[11px] rounded-full border border-border/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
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

export default Blog;
