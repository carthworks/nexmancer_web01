import PrinciplesSection from "../components/PrinciplesSection";
import { Arrow, ArrowUpRight, Button, Container, Reveal } from "../components/ui";
import { SITE, scheduleMailto } from "../lib/site";

const PRINCIPLES_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Engineering Principles — NEXMANCER PRIVATE LIMITED",
  description:
    "How NEXMANCER architects, verifies, and delivers custom software, verifiable AI, and secure systems.",
  url: `${SITE.url}principles`,
  publisher: {
    "@type": "Organization",
    name: SITE.legal,
    url: SITE.url,
  },
};

export default function PrinciplesPage() {
  return (
    <div className="noise relative isolate min-h-[calc(100svh-5rem)] overflow-hidden pb-20 pt-24 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRINCIPLES_SCHEMA) }}
      />
      <div className="grid-bg grid-fade absolute inset-0 -z-20" aria-hidden />

      <Container>
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <a
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs font-medium text-muted transition-colors hover:text-accent"
            >
              <span aria-hidden>←</span> Back to Home
            </a>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
              <a href="/services" className="hover:text-accent">Services (/services)</a>
              <span aria-hidden className="text-white/20">·</span>
              <a href="/about" className="hover:text-accent">About (/about)</a>
              <span aria-hidden className="text-white/20">·</span>
              <span className="text-accent">/principles</span>
            </div>
          </div>
        </Reveal>
      </Container>

      <PrinciplesSection asPage />

      <Container>
        <Reveal delay={180}>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-accent/25 bg-gradient-to-r from-graphite/90 via-graphite/70 to-accent/[0.08] p-7 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Ready to Put These Principles to Work?
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                Start with a fixed-scope 2-week discovery sprint.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Speak directly with our systems architects about your architecture, AI, or security bottlenecks.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button href={scheduleMailto("Engineering Principles & Discovery")}>
                Book a Discovery Call <ArrowUpRight />
              </Button>
              <Button href="/services" variant="secondary">
                Explore Services <Arrow />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
