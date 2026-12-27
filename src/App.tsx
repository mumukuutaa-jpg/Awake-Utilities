import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { COMMANDS, FILTERS, type CommandFilter } from "./data/commands";

const DISCORD_URL = "https://discord.gg/XjUjVUYeP";
const ZIP_URL = "/Awake-Utilities-Source.zip";

const NAV_ITEMS = [
  { id: "top", label: "Home" },
  { id: "commands", label: "Commands" },
  { id: "terms", label: "Terms" },
  { id: "source", label: "Source" },
  { id: "support", label: "Support" },
];

type TermsKey = "terms" | "privacy" | "usage";

const TERMS_TABS: { id: TermsKey; label: string }[] = [
  { id: "terms", label: "Terms of Service" },
  { id: "privacy", label: "Privacy Policy" },
  { id: "usage", label: "Command Usage" },
];

const TERMS_CONTENT: Record<
  TermsKey,
  { title: string; description: string; items: { title: string; text: string }[] }
> = {
  terms: {
    title: "Terms of Service",
    description: "The basic agreement for using Awake Utilities in a Discord server. Written plainly, without the noise.",
    items: [
      {
        title: "Acceptance",
        text: "By adding Awake Utilities to a server or using its commands, you agree to these terms and to Discord's own Terms of Service and Community Guidelines.",
      },
      {
        title: "Acceptable use",
        text: "Do not use the bot to spam, harass, evade moderation, exploit bugs, disrupt other servers, or attempt to gain unauthorized access to its systems.",
      },
      {
        title: "Availability",
        text: "The bot is provided as-is. Features, commands and uptime may change as maintenance, updates or platform changes require.",
      },
      {
        title: "Server responsibility",
        text: "Server owners are responsible for their configuration, staff permissions and how moderation tools are used within their community.",
      },
      {
        title: "Changes & contact",
        text: "These terms can be updated as the bot changes. Questions and concerns can be raised in the Discord support channel.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    description: "A short explanation of what the bot needs to work and why it needs it.",
    items: [
      {
        title: "What is processed",
        text: "To run commands, the bot may process Discord user IDs, server IDs, channel IDs, message content you submit to a command, and server settings you configure.",
      },
      {
        title: "Why it is processed",
        text: "That information is used to deliver command responses, keep server configuration, apply moderation actions, and prevent abuse or excessive requests.",
      },
      {
        title: "Retention",
        text: "Only the data needed to operate is kept, and only for as long as it is useful to the feature it supports. Removing configuration removes the related saved settings.",
      },
      {
        title: "No selling",
        text: "Server and user data is not sold or shared for advertising. Access is limited to what is necessary to operate and maintain the bot.",
      },
      {
        title: "Your requests",
        text: "For questions about stored data or to request removal where applicable, contact the team through the Discord support channel.",
      },
    ],
  },
  usage: {
    title: "Command Usage",
    description: "Everything you need to know before running your first command.",
    items: [
      {
        title: "Prefix",
        text: 'The message prefix is a single period: ".". Type a command such as .ping directly in a channel where the bot can read and send messages.',
      },
      {
        title: "All commands",
        text: "To see all commands, use /help or .help in Discord. The live help menu is the definitive, always-current command list.",
      },
      {
        title: "Arguments",
        text: "Angle brackets like <user> are required. Square brackets like [reason] are optional. Separate multiple options with a vertical bar where a command asks for it.",
      },
      {
        title: "Permissions",
        text: "Moderation and setup commands require the matching Discord permissions. The bot cannot perform actions above its own role or permissions.",
      },
      {
        title: "Rate limits",
        text: "Please avoid repeated automated requests. Rate limits may apply to keep the bot responsive for every server.",
      },
    ],
  },
};

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h8" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

function TerminalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3" />
      <path d="M13 15h4" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      {open ? (
        <>
          <path d="M6 6 18 18" />
          <path d="M18 6 6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

function CommandName({ name }: { name: string }) {
  const marker = name.startsWith(".") ? "." : "/";
  return (
    <>
      <span className="accent-prefix">{marker}</span>
      {name.slice(1)}
    </>
  );
}

async function writeToClipboard(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  document.execCommand("copy");
  document.body.removeChild(field);
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [filter, setFilter] = useState<CommandFilter>("All");
  const [query, setQuery] = useState("");
  const [termsTab, setTermsTab] = useState<TermsKey>("terms");
  const [toast, setToast] = useState("");
  const toastTimer = useRef<number | undefined>(undefined);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2200);
  }, []);

  const copy = useCallback(
    async (text: string, message: string) => {
      try {
        await writeToClipboard(text);
        showToast(message);
      } catch {
        showToast("Copy unavailable — select the text manually");
      }
    },
    [showToast],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: [0, 0.2, 0.5] },
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
  }, []);

  const filteredCommands = useMemo(() => {
    const search = query.trim().toLowerCase();
    return COMMANDS.filter((command) => {
      const matchesCategory = filter === "All" || command.category === filter;
      const matchesSearch =
        !search ||
        command.name.toLowerCase().includes(search) ||
        command.usage.toLowerCase().includes(search) ||
        command.description.toLowerCase().includes(search) ||
        command.category.toLowerCase().includes(search);
      return matchesCategory && matchesSearch;
    });
  }, [filter, query]);

  const activeTerms = TERMS_CONTENT[termsTab];

  const handleTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    element.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
    element.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
  };

  const resetTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--ry", "0deg");
    event.currentTarget.style.setProperty("--rx", "0deg");
  };

  return (
    <div className="site">
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
            <img className="brand-mark" src="/images/awake-mark.png" alt="Awake Utilities mascot" />
            <span>
              Awake <span>Utilities</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "is-active" : ""}
                onClick={() => setActiveSection(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="button button--dark header-cta" href={DISCORD_URL} target="_blank" rel="noreferrer">
              Join Support <ArrowUpRight />
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>

        <div className={`mobile-nav${menuOpen ? " is-open" : ""}`}>
          <div className="container mobile-nav-inner">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href={DISCORD_URL} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
              Discord Support ↗
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero section" id="top">
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <span className="eyebrow">
                <span className="dot" /> Discord utility bot
              </span>
              <h1>
                Utility tools, <br />
                <span className="accent-text">kept simple.</span>
              </h1>
              <p className="lead">
                Awake Utilities brings practical commands, server tools and clear information together in one calm, reliable Discord bot.
              </p>

              <div className="hero-actions">
                <a className="button button--dark" href={DISCORD_URL} target="_blank" rel="noreferrer">
                  Join Support <ArrowUpRight />
                </a>
                <a className="button button--outline" href="#commands">
                  View Commands <ArrowDown />
                </a>
              </div>

              <div className="help-inline">
                <TerminalIcon />
                <span>To see all commands, use</span>
                <code className="code-chip">/help</code>
                <span>or</span>
                <code className="code-chip">.help</code>
              </div>

              <div className="hero-facts">
                <div className="fact">
                  <span className="fact-label">Prefix</span>
                  <span className="fact-value mono">.</span>
                </div>
                <div className="fact">
                  <span className="fact-label">Help</span>
                  <span className="fact-value mono">/help · .help</span>
                </div>
                <div className="fact">
                  <span className="fact-label">Support</span>
                  <span className="fact-value">Discord channel</span>
                </div>
              </div>
            </div>

            <div className="hero-visual reveal" style={{ "--delay": "120ms" } as CSSProperties}>
              <div
                className="tilt-card"
                onPointerMove={handleTilt}
                onPointerLeave={resetTilt}
                aria-label="Awake Utilities mascot illustration"
              >
                <div className="tilt-image">
                  <img src="/images/awake-mascot.png" alt="Friendly coral-haired mascot holding a smiling cream plush" />
                </div>
                <div className="float-chip float-chip--top">
                  <span className="chip-icon">A</span> Awake Utilities
                </div>
                <div className="float-chip float-chip--bottom">
                  <span className="chip-icon mono">.</span> Prefix: .
                </div>
              </div>
              <div className="visual-caption">
                <span>Simple by design</span>
                <span>PNG artwork</span>
              </div>
            </div>
          </div>
        </section>

        <section className="help-section section" id="help">
          <div className="container help-grid">
            <div className="reveal">
              <span className="eyebrow">
                <span className="dot" /> Getting started
              </span>
              <h2>One command to see everything.</h2>
              <p className="lead">
                You do not need a manual to get started. Ask the bot for the live command menu and it will show you what is available.
              </p>
              <div className="help-points">
                <div className="help-point">
                  <CheckIcon />
                  <span>Use slash commands with <code className="code-chip">/help</code>.</span>
                </div>
                <div className="help-point">
                  <CheckIcon />
                  <span>Use the <code className="code-chip">.</code> prefix with <code className="code-chip">.help</code>.</span>
                </div>
                <div className="help-point">
                  <CheckIcon />
                  <span>Browse the full command directory on this page.</span>
                </div>
              </div>
            </div>

            <div className="terminal reveal" style={{ "--delay": "120ms" } as CSSProperties}>
              <div className="terminal-head">
                <span>Discord · #bot-commands</span>
                <span className="terminal-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
              <div className="terminal-body">
                <div className="terminal-line">
                  <span className="terminal-label">Slash command</span>
                  <span className="terminal-command mono">/help</span>
                  <span className="terminal-response">Awake Utilities · Command menu opened</span>
                </div>
                <div className="terminal-divider" />
                <div className="terminal-line">
                  <span className="terminal-label">Prefix command</span>
                  <span className="terminal-command mono">.help</span>
                  <span className="terminal-response">Awake Utilities · Full command list sent</span>
                </div>
              </div>
              <div className="terminal-foot">
                <span>
                  Prefix: <strong className="mono">.</strong>
                </span>
                <span>
                  Help: <strong className="mono">/help</strong> or <strong className="mono">.help</strong>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="commands-section section" id="commands">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">
                  <span className="dot" /> Command directory
                </span>
                <h2>All commands.</h2>
              </div>
              <p className="lead">
                Search or filter the reference below. In Discord, the always-current list is available with <span className="mono">/help</span> or <span className="mono">.help</span>.
              </p>
            </div>

            <div className="commands-toolbar reveal">
              <div className="category-tabs" role="group" aria-label="Command categories">
                {FILTERS.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`tab${filter === category ? " is-active" : ""}`}
                    aria-pressed={filter === category}
                    onClick={() => setFilter(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <label className="search-box">
                <SearchIcon />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search commands..."
                  aria-label="Search commands"
                />
              </label>
            </div>

            <p className="command-count">
              Showing {filteredCommands.length} of {COMMANDS.length} commands · Prefix <span className="mono">.</span>
            </p>

            <div className="command-grid">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((command, index) => (
                  <button
                    type="button"
                    className="command-card"
                    key={`${filter}-${query}-${command.name}`}
                    style={{ "--i": Math.min(index, 12) } as CSSProperties}
                    onClick={() => copy(command.name, `${command.name} copied to clipboard`)}
                    aria-label={`Copy ${command.name}`}
                    title={`Click to copy ${command.name}`}
                  >
                    <span className="command-top">
                      <span className="command-name mono">
                        <CommandName name={command.name} />
                      </span>
                      <span className="command-copy" aria-hidden="true">
                        <CopyIcon />
                      </span>
                    </span>
                    <span className="command-usage mono">{command.usage}</span>
                    <p className="command-description">{command.description}</p>
                    <span className="command-tag">{command.category}</span>
                  </button>
                ))
              ) : (
                <div className="empty-state">
                  <strong>No commands found</strong>
                  <p>Try another search or category. You can also run /help or .help in Discord.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="terms-section section" id="terms">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">
                  <span className="dot" /> Terms & privacy
                </span>
                <h2>The details, plainly.</h2>
              </div>
              <p className="lead">
                Straightforward terms, a short privacy policy and the rules for using commands. Nothing hidden in tiny print.
              </p>
            </div>

            <div className="terms-tabs reveal" role="group" aria-label="Terms sections">
              {TERMS_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`tab${termsTab === tab.id ? " is-active" : ""}`}
                  aria-pressed={termsTab === tab.id}
                  onClick={() => setTermsTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="terms-panel" key={termsTab}>
              <div className="terms-intro">
                <h3>{activeTerms.title}</h3>
                <p>{activeTerms.description}</p>
              </div>
              <ul className="terms-list">
                {activeTerms.items.map((item, index) => (
                  <li className="terms-item" key={item.title}>
                    <span className="terms-number mono">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="source-section section" id="source">
          <div className="container">
            <div className="source-card reveal">
              <div className="source-visual">
                <div className="source-box" aria-hidden="true">
                  <DownloadIcon />
                  <span>ZIP</span>
                </div>
                <div className="source-meta">
                  <strong>Awake Utilities</strong>
                  Complete website source<br />
                  React · Vite · Tailwind CSS<br />
                  Real PNG images<br />
                  Built <span className="mono">index.html</span>
                </div>
              </div>
              <div className="source-copy">
                <span className="eyebrow">
                  <span className="dot" /> Source code
                </span>
                <h3>Everything, in one .zip.</h3>
                <p>
                  Download the full project: React components, styles, command data, configuration, assets, documentation and the built site.
                </p>
                <div className="source-actions">
                  <a className="button button--dark" href={ZIP_URL} download="Awake-Utilities-Source.zip">
                    Download .zip <DownloadIcon />
                  </a>
                  <a className="button button--outline" href={DISCORD_URL} target="_blank" rel="noreferrer">
                    Discord Support <ArrowUpRight />
                  </a>
                </div>
                <div className="file-note">Awake-Utilities-Source.zip · No .webp assets · No gradients · No purple</div>
              </div>
            </div>
          </div>
        </section>

        <section className="support-section section" id="support">
          <div className="container support-grid">
            <div className="reveal">
              <span className="eyebrow">
                <span className="dot" /> Discord support
              </span>
              <h2>Need a hand?</h2>
              <p className="lead">
                Get help with commands, setup, reports or general questions in the Awake Utilities Discord support channel.
              </p>
              <div className="support-url">
                <code>discord.gg/XjUjVUYeP</code>
                <button className="copy-button" type="button" onClick={() => copy(DISCORD_URL, "Support link copied to clipboard")}>
                  <CopyIcon /> Copy link
                </button>
              </div>
              <div className="hero-actions">
                <a className="button button--light" href={DISCORD_URL} target="_blank" rel="noreferrer">
                  Open Discord Support <ArrowUpRight />
                </a>
              </div>
            </div>

            <div className="support-list reveal" style={{ "--delay": "120ms" } as CSSProperties}>
              <div className="support-row">
                <div>
                  <h3>Command help</h3>
                  <p>Confused by a command or an argument? Ask in the support channel.</p>
                </div>
                <a className="button button--accent" href={DISCORD_URL} target="_blank" rel="noreferrer" aria-label="Open Discord for command help">
                  Open <ArrowUpRight />
                </a>
              </div>
              <div className="support-row">
                <div>
                  <h3>Setup questions</h3>
                  <p>Get guidance with permissions, configuration and server features.</p>
                </div>
                <a className="button button--accent" href={DISCORD_URL} target="_blank" rel="noreferrer" aria-label="Open Discord for setup questions">
                  Open <ArrowUpRight />
                </a>
              </div>
              <div className="support-row">
                <div>
                  <h3>Report an issue</h3>
                  <p>Share clear steps so unexpected behavior can be looked into.</p>
                </div>
                <a className="button button--accent" href={DISCORD_URL} target="_blank" rel="noreferrer" aria-label="Open Discord to report an issue">
                  Open <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <a className="brand" href="#top">
                <img className="brand-mark" src="/images/awake-mark.png" alt="Awake Utilities mascot" />
                <span>
                  Awake <span>Utilities</span>
                </span>
              </a>
              <p>A minimal Discord utility bot. Practical commands, clear terms and a straightforward support channel.</p>
            </div>
            <div className="footer-col">
              <h3>Explore</h3>
              <a href="#commands">Commands</a>
              <a href="#help">Getting started</a>
              <a href="#terms">Terms</a>
              <a href="#source">Source .zip</a>
            </div>
            <div className="footer-col">
              <h3>Reference</h3>
              <span className="mono">Prefix: .</span>
              <span className="mono">/help</span>
              <span className="mono">.help</span>
              <a href={DISCORD_URL} target="_blank" rel="noreferrer">
                Discord Support ↗
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Awake Utilities. Not affiliated with Discord Inc.</span>
            <span>Minimal, consistent, solid.</span>
          </div>
        </div>
      </footer>

      <div className={`toast${toast ? " is-visible" : ""}`} role="status" aria-live="polite">
        <CheckIcon />
        {toast}
      </div>
    </div>
  );
}
