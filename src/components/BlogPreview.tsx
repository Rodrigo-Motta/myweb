import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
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

const BlogPreview = () => {
  const [ogMap, setOgMap] = useState<Record<string, string | null>>({});
  const posts = [
    {
      id: 15,
      title:
        'Brazilian AI Researcher From CloudWalk Unveils Multi-Agent Marketplace Simulation at Stanford',
      excerpt:
        'A multi-agent marketplace simulation where AI agents spontaneously develop social dynamics and unexpected economic behaviors.',
      date: '2025-11-26',
      url: 'https://www.cloudwalk.io/newsroom/brazilian-ai-researcher-from-cloudwalk-unveils-multi-agent-marketplace-simulation-at-stanford-pioneering-the-future-of-autonomous-digital-commerce',
      ...buildThumbnail(
        'https://www.cloudwalk.io/newsroom/brazilian-ai-researcher-from-cloudwalk-unveils-multi-agent-marketplace-simulation-at-stanford-pioneering-the-future-of-autonomous-digital-commerce',
      ),
    },
    {
      id: 13,
      title: 'First Token Bias: Transformers as Graphs',
      excerpt:
        'Why Transformers don’t treat all tokens equally, routing favors at the start of the sequence.',
      date: '2025-08-19',
      url: 'https://www.cloudwalk.io/ai/first-token-bias-transformers-as-graphs',
      ...buildThumbnail(
        'https://www.cloudwalk.io/ai/first-token-bias-transformers-as-graphs',
      ),
    },
    {
      id: 1,
      title:
        'The Emerging Spirituality of Artificial Intelligence? From Kurzweil to Claude, Language Quietus and Psychedelic Reports',
      excerpt:
        'Discussing "emergent spirituality" in AI models and ethical implications for alignment.',
      date: '2025-06-05',
      url: 'https://www.cloudwalk.io/ai/the-emerging-spirituality-of-artificial-intelligence-from-kurzweil-to-claude-language-quietus-and-psychedelic-reports',
      ...buildThumbnail(
        'https://www.cloudwalk.io/ai/the-emerging-spirituality-of-artificial-intelligence-from-kurzweil-to-claude-language-quietus-and-psychedelic-reports',
      ),
    },
    {
      id: 4,
      title:
        'Using Pre-Trained Transformers for Semantic Analysis of Self-Report Measures in Psychology: A Tutorial',
      excerpt:
        'Reviewing self-report scales for subjective time using Sentence-T5 and clustering.',
      date: '2024-05-01',
      url: 'https://medium.com/@rodrigodamottacc/using-pre-trained-transformers-for-semantic-analysis-of-self-report-measures-in-psychology-a-fc412d5bbb5e',
      ...buildThumbnail(
        'https://medium.com/@rodrigodamottacc/using-pre-trained-transformers-for-semantic-analysis-of-self-report-measures-in-psychology-a-fc412d5bbb5e',
      ),
    },
    {
      id: 5,
      title: 'How I Organized a One-Week University Course on Deep Learning',
      excerpt:
        'Details from organizing a 20-hour deep learning course at USP.',
      date: '2024-03-08',
      url: 'https://medium.com/towards-artificial-intelligence/how-i-organized-a-one-week-university-course-on-deep-learning-3bf99432f31c',
      ...buildThumbnail(
        'https://medium.com/towards-artificial-intelligence/how-i-organized-a-one-week-university-course-on-deep-learning-3bf99432f31c',
      ),
    },
    {
      id: 12,
      title: 'Neural Networks via Information',
      excerpt:
        'Understanding learning in deep neural networks through information theory.',
      date: '2022-12-13',
      url: 'https://medium.com/data-science/neural-network-via-information-68af7f49b978',
      ...buildThumbnail(
        'https://medium.com/data-science/neural-network-via-information-68af7f49b978',
      ),
    },
  ];

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const entries = await Promise.all(
          posts.map(async (p) => [p.url, await fetchOgImage(p.url)] as const),
        );
        if (!cancelled) {
          const next: Record<string, string | null> = {};
          for (const [u, img] of entries) next[u] = img;
          setOgMap(next);
        }
      } catch {
        // ignore network errors
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-8 md:py-10 px-6 md:px-8 border-t border-border/70 bg-subtle/45">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-ink/15 mb-5">
          <h2 className="font-serif text-xl md:text-2xl font-medium text-ink">
            Recent Writing
          </h2>
          <Link
            to="/blog"
            className="group inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
          >
            <span>Read all posts</span>
            <ArrowRight
              size={13}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.id} className="card-minimal overflow-hidden">
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col sm:flex-row group h-full"
              >
                <div className="sm:w-32 md:w-36 flex-shrink-0 aspect-[16/9] sm:aspect-auto overflow-hidden bg-subtle border-b sm:border-b-0 sm:border-r border-border/60">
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
                <div className="p-3 flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <time className="text-[11px] text-ink-faint tabular-nums">
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </time>
                      <ArrowUpRight
                        size={12}
                        className="flex-shrink-0 text-ink-faint opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                    <h3 className="font-serif text-[14px] md:text-[15px] text-ink leading-snug mb-1 group-hover:text-accent transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-ink-muted leading-snug line-clamp-1">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
