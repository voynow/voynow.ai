import AsciiField from "./AsciiField";
import Activity from "./Activity";

// Bootstrap Icons, see public/bootstrap-icons-LICENSE.txt
const icons = {
  github: <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>,
  x: <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/>,
  linkedin: <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>,
  email: <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z"/>,
};

const links = [
  { label: "GitHub", href: "https://github.com/voynow", size: 18, icon: icons.github },
  { label: "X", href: "https://x.com/voynow", size: 17, icon: icons.x },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/voynow/", size: 16, icon: icons.linkedin },
  { label: "Email", href: "mailto:voynow99@gmail.com", size: 18, icon: icons.email },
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
    role: "Agent Engineer",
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
            {links.map(({ label, href, size, icon }) => (
              <a key={label} href={href} aria-label={label} title={label}>
                <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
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
        <Activity />
      </div>
    </main>
  );
}
