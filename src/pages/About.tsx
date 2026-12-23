import { FileText, ArrowUpRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Trajectory from '../components/Trajectory';
import { withBasePath } from '../utils/assetPath';

const About = () => {
  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <Navigation />

      <main className="flex-1 pt-28 md:pt-36 pb-12 px-6 md:px-8 animate-fade-up">
        <div className="max-w-5xl mx-auto">
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-8 border-b border-ink/15">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint mb-3">
                Background
              </p>
              <h1 className="font-serif font-medium text-3xl md:text-5xl text-ink mb-3 leading-[1.15]">
                About Me
              </h1>
              <p className="font-serif text-lg md:text-[19px] text-ink-muted">
                A brief path across physics, neuroscience, complex systems, and AI.
              </p>
            </div>
            <a
              href={withBasePath('CV_Rodrigo_academic_up-web.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface text-xs font-medium text-ink hover:border-ink/40 hover:-translate-y-0.5 transition-all duration-200"
            >
              <FileText size={14} strokeWidth={1.75} />
              <span>Academic CV</span>
              <ArrowUpRight size={13} className="text-ink-faint" />
            </a>
          </header>

          {/* Intro */}
          <p className="max-w-3xl font-serif text-[17px] md:text-[18px] text-ink leading-[1.78]">
            Welcome to my digital space where I share my work, thoughts, and creative journey. Here you can find a brief timeline and some pieces of information about me.
          </p>

          {/* Interactive Minimalist Trajectory */}
          <Trajectory />

          {/* Editorial Bio */}
          <section className="mt-14 pt-12 border-t border-border/80">
            <div className="max-w-3xl space-y-5 font-serif text-[17px] md:text-[18px] text-ink-muted leading-[1.78]">
              <p>
                When I figured out that astrophysics was not quite for me, I was absolutely captivated by the world of complex systems, computers, data, and probability. From that moment on, my mind became absorbed by challenging questions: how can intelligence emerge from simple rules? Can we model consciousness? How do networks and algorithms shape our understanding of reality?
              </p>
              <p>
                I'm currently doing work on representation learning of clients for financial foundation models and post-training for downstream tasks at CloudWalk. Moreover, I've been investigating collective behavior and complex systems, spanning brain dynamics to AI agentic systems. My work bridges academic research in brain and mind studies with practical applications of data science in industry.
              </p>
              <p>
                One of my recent projects explores marketplaces as computational laboratories: agents act as merchants and the network structure is endogenous and time-varying (links form and dissolve as a consequence of interaction outcomes).
              </p>
            </div>
          </section>

          {/* Community section */}
          <section className="mt-14 pt-12 border-t border-border/80 grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <div className="p-2 rounded-xl border border-border/80 bg-surface">
                <img
                  src={withBasePath('community.png')}
                  alt="Community engagement"
                  className="w-full h-auto rounded-lg object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl font-medium text-ink">
                Tech &amp; Innovation Community Building
              </h2>
              <div className="space-y-4 font-serif text-[16px] md:text-[17px] text-ink-muted leading-[1.75]">
                <p>
                  I have been deeply involved in building and nurturing the Tech &amp; Innovation Community at the Institute of Physics. I led initiatives to create a space where students and researchers could regularly meet to explore new technologies, discuss recent scientific papers, and share emerging ideas.
                </p>
                <p>
                  To make knowledge and innovation accessible, I developed and taught an open-access Deep Learning course that is freely available online. The course breaks down core concepts in a clear and practical way for beginners and curious learners. You can watch the full series on{' '}
                  <a
                    href="https://www.youtube.com/watch?v=oWuDvjnGdvU&list=PLgK8OuJjPC4Pi5rn9LmCeQuuDVuzj_6TF"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink editorial-underline hover:text-accent"
                  >
                    YouTube (Deep Learning Course)
                  </a>
                  .
                </p>
                <p>
                  These community-driven efforts promote interdisciplinary learning and empower people from diverse backgrounds to explore data science, machine learning, and computational thinking.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
