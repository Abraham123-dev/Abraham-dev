import abrahamImg from "../assets/Abraham.jpg";
import { FadeIn } from "./FadeIn";
import { PageTransition } from "./PageTransition";

export function Bio() {
  return (
    <PageTransition>
      <section className="min-h-screen pt-32 md:pt-40 pb-20 md:pb-32 px-5 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 lg:gap-16 relative items-start">
          
          {/* Left Column: Title & Sticky Image */}
          <div className="md:col-span-5 lg:col-span-5 flex flex-col relative">
            <div className="sticky top-32">
              <FadeIn delay={0.2}>
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-8 md:mb-12">
                  Bio.
                </h1>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="w-full aspect-[3/4] bg-[#111] rounded-2xl overflow-hidden relative group max-w-[260px] sm:max-w-[300px] md:max-w-[320px] lg:max-w-[360px] shadow-2xl">
                  <img 
                    src={abrahamImg} 
                    alt="Portrait of Abraham" 
                    className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none"></div>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Right Column: Biography Text */}
          <div className="md:col-span-7 lg:col-span-7 flex flex-col pt-4 md:pt-0 lg:pt-32">
            <FadeIn delay={0.4}>
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium italic text-foreground/90 mb-8 md:mb-12 leading-tight text-balance">
                Building things that work well and solve real problems.
              </h3>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="flex flex-col gap-8 md:gap-10 lg:gap-12 text-base sm:text-lg md:text-xl text-muted leading-relaxed text-balance font-light">
                <p>
                  I work across the whole stack — Next.js and React on the front, Node.js and Python on the back, Postgres and MongoDB underneath, with queues, caching, and AI on top — and I'm comfortable in the unglamorous parts too: writing the queries, fixing auth, chasing a bug through three layers, testing it, and pushing it live.
                </p>
                <p>
                  I built Braudle solo, across both frontend and backend: an AI tutor that turns uploaded PDFs and images into adaptive learning, with direct-to-storage uploads, a BullMQ document processing pipeline, and Groq model routing.
                </p>
                <p>
                  Voxy is an agentic AI employee for businesses. It only answers from the business's real data, drafts orders from database prices instead of letting the model make up a price, and takes payment through Paystack. Axis is payment infrastructure for AI agents — spending limits, budgets, merchant allowlists, and an audit trail for every transaction. I've also worked on real products outside AI: a ticketing platform at Axile, and a Clinical Decision Support System deployed at a clinic here at OAU.
                </p>
                <p>
                  Lately I've been spending more time on the part underneath the feature — how a system is put together, how it holds up when it gets busy, how data moves through it, and where it can fail. With Braudle that meant thinking through the document pipeline, the queue, the cache, auth, and rate limiting before the tutoring could feel simple on the surface. It's the same thinking behind my Python file-processing work — upload, queue the job, process it in the background, and let the client check on it. A lot of that comes from my Software Engineering course at OAU: algorithms and data structures for choosing the right approach, system architecture for how the pieces fit together, and the development life cycle for building in a way that doesn't fall apart later.
                </p>
                <p>
                  I'm a full-time student at Obafemi Awolowo University (OAU), studying Software Engineering, and I'm looking for full-time junior roles — remote, on-site, or hybrid.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.6}>
              <div className="mt-12 md:mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12 border-t border-foreground/10 pt-10 md:pt-12 lg:pt-16">
                <div>
                  <h4 className="text-[10px] sm:text-xs font-mono tracking-widest text-foreground uppercase mb-5">Core Focus</h4>
                  <ul className="text-sm md:text-base text-muted flex flex-col gap-3 text-balance">
                    <li>Full-Stack Development</li>
                    <li>System Design</li>
                    <li>AI Systems &amp; Agents</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] sm:text-xs font-mono tracking-widest text-foreground uppercase mb-5">Current Pursuits</h4>
                  <ul className="text-sm md:text-base text-muted flex flex-col gap-3 text-balance">
                    <li>Backend Architecture</li>
                    <li>System Design Fundamentals</li>
                    <li>Production AI Systems</li>
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </section>
    </PageTransition>
  );
}
