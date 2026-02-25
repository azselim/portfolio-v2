import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Twitter,
} from "lucide-react";

function ExternalLink({
  href,
  children,
  muted = false,
}: {
  href: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`underline decoration-white/25 underline-offset-3 transition-colors hover:decoration-white/60 ${
        muted ? "text-muted hover:text-foreground" : "text-foreground"
      }`}
    >
      {children}
    </a>
  );
}

function Section({
  title,
  delay,
  children,
}: {
  title: string;
  delay: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`animate-in ${delay}`}>
      <h2 className="mb-4 font-mono text-sm tracking-wide text-muted">
        / {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen justify-center px-6 py-16 sm:py-24">
      <main className="w-full max-w-xl space-y-12">
        {/* Header */}
        <header className="animate-in delay-1 space-y-4">
          <h1 className="text-2xl font-medium tracking-tight">Adam Selim</h1>
          <p className="leading-relaxed text-muted">
            Studied Software Engineering then Computer Science at the{" "}
            <ExternalLink href="https://uwaterloo.ca">
              University of Waterloo
            </ExternalLink>{" "}
            before dropping out to build{" "}
            <ExternalLink href="https://vallo.dev">Vallo</ExternalLink> — cloud
            sandboxes for coding agents.
          </p>
        </header>

        {/* Thesis */}
        <section className="animate-in delay-2">
          <p className="leading-relaxed text-muted">
            AI models are becoming so capable that their intelligence is no
            longer the bottleneck for coding ability, tooling is. As models get
            better at testing and validating their own changes, it becomes
            practical to run several agents in parallel to 10x development
            speed. {" "}
            <ExternalLink href="https://builders.ramp.com/post/why-we-built-our-background-agent" muted>
              Ramp&apos;s Inspect
            </ExternalLink>{" "}
            already authors 30% of their PRs,{" "}
            <ExternalLink href="https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents" muted>
              Stripe built Minion
            </ExternalLink>{" "}
             internally, and nearly every major tech company is
            building background coding agents. We&apos;re building the
            infrastructure to support this shift.
          </p>
        </section>

        <div className="animate-in delay-3">
          <hr className="border-border" />
        </div>

        {/* Now */}
        <Section title="Now" delay="delay-3">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <span className="font-medium">Co-Founder & CTO</span>
                <span className="text-muted"> — </span>
                <ExternalLink href="https://vallo.dev">Vallo</ExternalLink>
              </div>
              <span className="shrink-0 font-mono text-xs text-muted">
                2025–
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Cloud sandboxes for coding agents. Giving devs the full infra to run multiple agents in parallel to 10x development speed, with accurate previews and testing.
            </p>
          </div>
        </Section>

        {/* Previously */}
        <Section title="Previously" delay="delay-4">
          <div className="space-y-5">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="font-medium">Lead Engineer</span>
                  <span className="text-muted"> — </span>
                  <ExternalLink href="https://caseclock.ai">
                    CaseClock
                  </ExternalLink>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted">
                  Founding team
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="font-medium">Organizer</span>
                  <span className="text-muted"> — </span>
                  <ExternalLink href="https://hackthenorth.com">
                    Hack the North
                  </ExternalLink>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted">
                  Canada&apos;s largest hackathon
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="font-medium">Student</span>
                  <span className="text-muted"> — </span>
                  <ExternalLink href="https://uwaterloo.ca">
                    University of Waterloo
                  </ExternalLink>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted">
                  SE → CS
                </span>
              </div>
            </div>
          </div>
        </Section>

        <div className="animate-in delay-5">
          <hr className="border-border" />
        </div>

        {/* Links */}
        <footer className="animate-in delay-6">
          <div className="flex flex-wrap gap-5">
            <a
              href="https://x.com/selimaz_"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <Twitter size={14} />
              <span>X</span>
              <ArrowUpRight size={10} className="opacity-40" />
            </a>
            <a
              href="https://github.com/azselim"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <Github size={14} />
              <span>GitHub</span>
              <ArrowUpRight size={10} className="opacity-40" />
            </a>
            <a
              href="https://www.linkedin.com/in/adamzselim/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
              <ArrowUpRight size={10} className="opacity-40" />
            </a>
            <a
              href="mailto:adam@vallo.dev"
              className="flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <Mail size={14} />
              <span>Email</span>
              <ArrowUpRight size={10} className="opacity-40" />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
