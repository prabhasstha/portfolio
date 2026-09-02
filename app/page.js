import { Code2, Server, PenTool, LayoutGrid, Database, Quote, Mail, Terminal as GithubIcon, MapPin } from "lucide-react";
import Terminal from "./components/Terminal";
import { profile, heroStats, projects, skillsList, impactStats, quote } from "./data/content";

const icons = { Code2, Server, PenTool, LayoutGrid, Database };

export default function Home() {
  return (
    <>
      <header className="border-b border-ink/10 py-6">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between px-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
            designing<span className="text-signal">/</span>building
            <br />
            for the web
          </div>
          <div className="flex h-[38px] w-[38px] items-center justify-center border border-ink/30 font-display text-sm font-semibold">
            P<span className="text-signal">/</span>S
          </div>
          <div className="text-right">
            <nav className="flex gap-7">
              <a href="#work" className="font-mono text-xs uppercase tracking-wider text-ink-soft transition hover:text-trace">
                Work
              </a>
              <a href="#skills" className="font-mono text-xs uppercase tracking-wider text-ink-soft transition hover:text-trace">
                Skills
              </a>
              <a href="#contact" className="font-mono text-xs uppercase tracking-wider text-ink-soft transition hover:text-trace">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      <section className="pt-20 pb-8 md:pt-28 md:pb-10">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-start gap-16 px-6 md:grid-cols-[1.15fr_0.85fr] md:px-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              portfolio <span className="text-signal">/</span> 2026
            </div>
            <h1 className="mt-5 font-display text-[clamp(52px,7.5vw,100px)] font-bold uppercase leading-[0.92] tracking-tight">
              Prabhas
              <br />
              Shrestha
            </h1>
            <div className="mt-6 font-mono text-base tracking-wide text-signal-dark">
              Full-Stack Developer <span className="mx-2 text-ink-faint">//</span> UI/UX Designer
            </div>
            <p className="mt-6 max-w-[420px] text-ink-soft">{profile.tagline}</p>
            <div className="mt-6 h-[3px] w-14 bg-trace" />
            <div className="mt-8 flex items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 border border-ink px-5 py-3 font-mono text-[12.5px] uppercase tracking-wide transition hover:bg-ink hover:text-paper"
              >
                Get in touch
              </a>
              <a
                href="#work"
                className="border-b border-transparent font-mono text-[12.5px] uppercase tracking-wide text-ink-soft hover:border-ink hover:text-ink"
              >
                View work ↓
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-8 -top-8 -z-10 h-64 w-64 rounded-full bg-trace/10 blur-3xl" />
            <div className="absolute -bottom-10 left-10 -z-10 h-40 w-40 rounded-full bg-signal/10 blur-3xl" />
            <Terminal />
            <div className="mt-5 flex border border-ink/30">
              {heroStats.map((s, i) => (
                <div
                  key={s.l}
                  className={`flex-1 border-ink/30 px-3 py-3.5 text-center ${i < heroStats.length - 1 ? "border-r" : ""}`}
                >
                  <div className="font-display text-xl font-bold text-signal-dark">{s.n}</div>
                  <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-wide text-ink-soft">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" id="work">
        <div className="mx-auto max-w-[1180px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.85fr_1fr_1fr_1fr] md:gap-6">
            <div>
              <h2 className="font-display text-[28px] font-bold uppercase leading-tight tracking-tight">
                Selected
                <br />
                Projects
              </h2>
              <div className="mt-3 h-[3px] w-10 bg-trace" />
              <p className="mt-5 max-w-[220px] text-[14.5px] text-ink-soft">
                A selection of work that reflects strategy, clarity, and impact.
              </p>
              <a
                href={`https://${profile.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-wide text-trace hover:text-signal-dark"
              >
                View all projects →
              </a>
            </div>

            {projects.map((p) => (
              <div key={p.name} className="group">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-lg font-bold text-signal-dark">{p.version}</span>
                  <span>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] font-semibold uppercase tracking-wide text-ink hover:text-signal-dark"
                      >
                        {p.name} ↗
                      </a>
                    <div className="text-[12px] text-ink-soft">{p.category}</div>
                  </span>
                </div>
                <div className="mt-2 h-[2px] w-8 bg-trace transition-all duration-300 group-hover:w-full" />
                  <a        
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 block h-[170px] overflow-hidden border border-ink/10 bg-paper-alt"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-paper-alt py-16" id="skills">
        <div className="mx-auto max-w-[1180px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:divide-x md:divide-ink/15">
            <div className="md:pr-14">
              <h2 className="font-display text-[22px] font-bold uppercase tracking-tight">Skills &amp; Toolkit</h2>
              <div className="mt-3 h-[3px] w-10 bg-trace" />

              <div className="mt-8 space-y-5">
                {skillsList.map((s, i) => {
                  const Icon = icons[s.icon];
                  const barColor = i % 2 === 0 ? "bg-trace" : "bg-signal";
                  return (
                    <div key={s.label} className="flex items-center gap-4">
                      <Icon className="h-4 w-4 flex-shrink-0 text-ink-soft" strokeWidth={1.5} />
                      <span className="w-[170px] flex-shrink-0 font-mono text-[12px] uppercase tracking-wide text-ink-soft">
                        {s.label}
                      </span>
                      <div className="relative h-[2px] flex-1 bg-ink/10">
                        <div className={`absolute left-0 top-0 h-full ${barColor}`} style={{ width: `${s.level}%` }} />
                      </div>
                      <span className="w-9 flex-shrink-0 text-right font-mono text-[12px] text-ink-soft">{s.level}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="md:pl-14">
              <h2 className="font-display text-[22px] font-bold uppercase tracking-tight">Impact &amp; Experience</h2>
              <div className="mt-3 h-[3px] w-10 bg-trace" />

              <div className="mt-8 flex divide-x divide-ink/15">
                {impactStats.slice(0, 3).map((s) => (
                  <div key={s.lab} className="flex-1 px-5 first:pl-0">
                    <div className="font-display text-4xl font-bold text-signal-dark">{s.num}</div>
                    <div className="mt-2 font-mono text-[10px] uppercase tracking-wide text-ink-soft">{s.lab}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-4 bg-ink p-6 text-[#EDEFF3]">
                <Quote className="h-6 w-6 flex-shrink-0 text-trace" fill="currentColor" strokeWidth={0} />
                <div>
                  <p className="font-display text-[17px] leading-snug">{quote.text}</p>
                  <div className="mt-3 font-mono text-[11px] uppercase tracking-wide text-white/50">{quote.attr}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" id="contact">
        <div className="mx-auto max-w-[1180px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.85fr_1.15fr_1fr] md:divide-x md:divide-ink/10">
            <div>
              <h2 className="font-display text-[22px] font-bold uppercase leading-tight tracking-tight">
                Let&apos;s
                <br />
                Connect
              </h2>
              <div className="mt-3 h-[3px] w-10 bg-trace" />
              <p className="mt-6 max-w-[220px] text-[14.5px] text-ink-soft">
                I&apos;m currently available for freelance and full-time opportunities.
              </p>
            </div>

            <div className="space-y-6 md:pl-12">
              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-trace" strokeWidth={1.5} />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wide text-ink-faint">Email</div>
                  <a href={`mailto:${profile.email}`} className="text-[14.5px] text-ink hover:text-signal-dark">
                    {profile.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <GithubIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-trace" strokeWidth={1.5} />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wide text-ink-faint">Github</div>
                  <a href={`https://${profile.github}`} className="text-[14.5px] text-ink hover:text-signal-dark">
                    {profile.github}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-trace" strokeWidth={1.5} />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wide text-ink-faint">Location</div>
                  <div className="text-[14.5px] text-ink">{profile.location}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-ink p-8 md:pl-12">
              <div className="font-display text-lg font-bold uppercase leading-snug tracking-tight text-[#EDEFF3]">
                Let&apos;s build
                <br />
                something
                <br />
                <span className="text-signal">great together</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink/10 bg-paper-alt py-6">
        <div className="mx-auto flex max-w-[1180px] flex-col items-center gap-2 px-6 text-center md:flex-row md:justify-between md:px-10 md:text-left">
          <span className="font-mono text-[11px] tracking-wide text-ink-faint">
            © 2026 {profile.name.toUpperCase()} — ALL RIGHTS RESERVED
          </span>
          <span className="font-mono text-[11px] tracking-wide text-ink-faint">BUILT WITH CODE, NOT TEMPLATES</span>
        </div>
      </footer>
    </>
  );
}