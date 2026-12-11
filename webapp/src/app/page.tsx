import AsciiField from "./AsciiField";

const icons = {
  github: (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </>
  ),
  x: (
    <>
      <path d="M4 3h4.6L20 21h-4.6z" />
      <path d="M19.5 3 13.4 10" />
      <path d="M4.5 21 10.6 14" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  email: (
    <>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
};

const links = [
  { label: "GitHub", href: "https://github.com/voynow", icon: icons.github },
  { label: "X", href: "https://x.com/voynow", icon: icons.x },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/voynow/", icon: icons.linkedin },
  { label: "Email", href: "mailto:voynow99@gmail.com", icon: icons.email },
];

const work = [
  {
    title: "Kling Capital",
    role: "CTO",
    href: "https://klingcapital.com",
    date: "2025 — Present",
    description: (
      <>
        I built a platform where coding agents research trading strategies.
        Those strategies account for over $500M in monthly volume.{" "}
        <a className="hiring" href="https://klingcapital.com/careers">We’re hiring.</a>
      </>
    ),
  },
  {
    title: "Chat With JFK Files",
    href: "https://chatwithjfkfiles.com",
    date: "2025",
    description: "I launched it hours after the files dropped. It reached 20,000 users overnight, passed a million views on X, and processed over 400M tokens.",
  },
  {
    title: "Cantor",
    role: "AI Agent Engineer",
    href: "https://x.com/voynow",
    date: "2024",
    description: "I led work on a text-to-SQL agent for brokers, built an LLM evaluation platform, and scaled data extraction 100×, saving about 8,500 hours a year.",
  },
];

function Arrow() {
  return (
    <svg className="arrow" aria-hidden="true" viewBox="0 0 16 16" width="14" height="14"
      fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 12.5 12.5 3.5M4 3.5h8.5V12" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <div className="field" aria-hidden="true"><AsciiField /></div>
      <div className="page">
        <header>
          <div>
            <h1>Jamie Voynow</h1>
            <p className="location">CTO, Kling Capital <span>New York</span></p>
          </div>
          <nav aria-label="Contact">
            {links.map(({ label, href, icon }) => (
              <a key={label} href={href} aria-label={label} title={label}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icon}
                </svg>
              </a>
            ))}
          </nav>
        </header>

        <section className="intro">
          <h2>Building an AI‑native hedge fund.</h2>
          <p>
            AI agents already out-engineer and out-research the pros.
            At Kling, I’m building a fund where the engineer and the
            trader are the same person.
          </p>
        </section>

        <section className="work" aria-label="Selected work">
          {work.map(({ title, href, date, role, description }) => (
            <article key={title}>
              <h3>
                <a href={href}>{title}<Arrow /></a>
                {role && <span>{role}</span>}
              </h3>
              <span className="date">{date}</span>
              <p>{description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
