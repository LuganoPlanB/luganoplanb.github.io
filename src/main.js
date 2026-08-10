import "./style.css";
import "./theme/theme.css";

import {
  createPlanBFooter,
  createPlanBHeader,
  createPlanBPageShell,
  createPlanBSiteHeader,
  initializePlanBThemeToggle,
} from "./theme/index.js";

const githubOrganization = "https://github.com/LuganoPlanB";

const siteHeader = createPlanBSiteHeader({
  brand: "Plan B Foundation",
  navItems: [
    { label: "About", href: "#about" },
    { label: "Participate", href: "#participate" },
    { label: "Knowledge", href: "#knowledge" },
    { label: "Software", href: "#software" },
  ],
  action: { label: "Explore GitHub", href: githubOrganization },
});

const footer = createPlanBFooter({
  brand: "Plan B Foundation",
  summary:
    "Open proposals, shared knowledge, and reusable software for Lugano's civic digital infrastructure.",
  groups: [
    {
      title: "Explore",
      links: [
        { label: "About", href: "#about" },
        { label: "Knowledge", href: "#knowledge" },
        { label: "Software", href: "#software" },
      ],
    },
    {
      title: "Contribute",
      links: [
        { label: "Improvement proposals", href: "https://github.com/LuganoPlanB/LIPs" },
        { label: "Technology radar", href: "https://github.com/LuganoPlanB/tech-radar" },
        { label: "GitHub organization", href: githubOrganization },
      ],
    },
  ],
  meta: "Built in the open with the reusable Plan B Vite theme.",
});

const app = document.querySelector("#app");

app.replaceChildren(
  createPlanBPageShell({
    siteHeader,
    header: createPlanBHeader({
      eyebrow: "Lugano Plan B",
      title: "Open infrastructure for civic experiments",
      lede:
        "A shared home for proposals, public-interest technology, and open-source tools that help communities explore and build Lugano's digital future.",
    }),
    footer,
    mainContent: `
      <section class="planb-panel site-intro" id="about">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">About the foundation</p>
          <h2>From public ideas to maintainable digital infrastructure.</h2>
          <p>
            Plan B Foundation brings civic discussion, technical exploration, and reusable
            implementation together. The work is published openly so residents, builders,
            researchers, and institutions can inspect it, question it, and contribute.
          </p>
        </div>
        <p class="site-intro__note">
          This site gathers the foundation's public projects. Each repository remains the
          authoritative source for its status, documentation, and contribution process.
        </p>
      </section>

      <section class="planb-panel planb-grid" aria-label="Areas of work">
        <article class="planb-card">
          <h3>Open city knowledge</h3>
          <p>Shared proposals and technical references make public digital choices easier to understand and improve.</p>
        </article>
        <article class="planb-card">
          <h3>Civic hacking</h3>
          <p>Small, inspectable prototypes help communities test ideas before they become long-lived infrastructure.</p>
        </article>
        <article class="planb-card">
          <h3>Smart city tools</h3>
          <p>Reusable building blocks support verifiable data, privacy-aware participation, and resilient services.</p>
        </article>
        <article class="planb-card">
          <h3>Community stewardship</h3>
          <p>Versioned documents, open repositories, and reviewable releases keep knowledge useful beyond a single event.</p>
        </article>
      </section>

      <section class="planb-panel" id="participate">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Participate</p>
          <h2>There is more than one way into the work.</h2>
          <p>
            Start with a proposal, examine the technology landscape, or contribute directly to
            an implementation. The public repositories preserve the discussion and the result.
          </p>
        </div>
        <div class="planb-logo-grid">
          <article class="planb-logo-card">
            <div class="planb-logo-mark" aria-hidden="true">01</div>
            <div>
              <h3>Propose</h3>
              <p>Use Lugano Improvement Proposals to describe a need, context, alternatives, and a reviewable path forward.</p>
            </div>
          </article>
          <article class="planb-logo-card">
            <div class="planb-logo-mark" aria-hidden="true">02</div>
            <div>
              <h3>Explore</h3>
              <p>Use the technology radar to compare tools and practices before committing to an implementation.</p>
            </div>
          </article>
          <article class="planb-logo-card">
            <div class="planb-logo-mark" aria-hidden="true">03</div>
            <div>
              <h3>Build and review</h3>
              <p>Open-source repositories expose code, tests, releases, and operational constraints for practical collaboration.</p>
            </div>
          </article>
        </div>
      </section>

      <section class="planb-panel" aria-labelledby="working-loop-title">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Working loop</p>
          <h2 id="working-loop-title">A transparent path from question to reusable result.</h2>
        </div>
        <ol class="planb-timeline" aria-label="Foundation working loop">
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Listen</span>
            <div>
              <h3>Frame the public need</h3>
              <p>Describe the people, constraints, and decisions involved before selecting technology.</p>
            </div>
          </li>
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Discuss</span>
            <div>
              <h3>Make alternatives visible</h3>
              <p>Versioned proposals and open review leave a durable explanation of why a direction was chosen.</p>
            </div>
          </li>
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Prototype</span>
            <div>
              <h3>Test the smallest useful implementation</h3>
              <p>Working software and reproducible tests turn assumptions into evidence that others can inspect.</p>
            </div>
          </li>
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Share</span>
            <div>
              <h3>Publish knowledge with the code</h3>
              <p>Documentation, releases, and operational boundaries make a result reusable beyond its original team.</p>
            </div>
          </li>
        </ol>
      </section>

      <section class="planb-panel" id="knowledge">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Open knowledge</p>
          <h2>Documents for decisions, learning, and reuse.</h2>
          <p>These living resources connect civic questions with technical choices and implementation detail.</p>
        </div>
        <div class="planb-publication-grid">
          <article class="planb-publication-card">
            <p class="planb-card-kicker">Public process · Versioned</p>
            <h3>Lugano Improvement Proposals</h3>
            <p>Concise documents used to propose, discuss, and track improvements to Lugano's civic digital infrastructure and related public processes.</p>
            <dl class="planb-meta-list">
              <div>
                <dt>Format</dt>
                <dd>Markdown proposals</dd>
              </div>
              <div>
                <dt>Participation</dt>
                <dd>Issues and pull requests</dd>
              </div>
            </dl>
            <a class="planb-text-link" href="https://github.com/LuganoPlanB/LIPs">Browse the proposals</a>
          </article>
          <article class="planb-publication-card">
            <p class="planb-card-kicker">Living reference · Maintained</p>
            <h3>Technology Radar</h3>
            <p>A structured, reviewable view of technologies and practices, organized into rings and quadrants from repository-owned data.</p>
            <dl class="planb-meta-list">
              <div>
                <dt>Format</dt>
                <dd>Interactive Vite site</dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>Versioned YAML data</dd>
              </div>
            </dl>
            <a class="planb-text-link" href="https://github.com/LuganoPlanB/tech-radar">Explore the radar source</a>
          </article>
        </div>
      </section>

      <section class="planb-panel" id="software">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Open-source software</p>
          <h2>Building blocks for verifiable and resilient services.</h2>
          <p>
            Each project links to its source repository, where current readiness, limitations,
            releases, and operating instructions are documented.
          </p>
        </div>
        <div class="planb-software-grid">
          <article class="planb-software-card">
            <div class="planb-software-card__header"><div class="planb-logo-mark" aria-hidden="true">SF</div><p class="planb-card-kicker">Developer toolchain</p></div>
            <h3>SwissLedger Foundry</h3>
            <p>A SwissLedger-focused distribution of Forge, Cast, Anvil, and Chisel for building, testing, and interacting with Solidity contracts.</p>
            <div class="planb-action-row"><a class="planb-button-link" href="https://github.com/LuganoPlanB/swissledger-foundry">View project</a><a class="planb-text-link" href="https://github.com/LuganoPlanB/swissledger-foundry#readme">Read documentation</a></div>
          </article>
          <article class="planb-software-card">
            <div class="planb-software-card__header"><div class="planb-logo-mark" aria-hidden="true">SM</div><p class="planb-card-kicker">Verifiable sets</p></div>
            <h3>SwissLedger Merkle</h3>
            <p>An on-chain active-root registry and local client for verifying membership in StandardMerkleTree-compatible sets.</p>
            <div class="planb-action-row"><a class="planb-button-link" href="https://github.com/LuganoPlanB/swissledger-merkle">View project</a><a class="planb-text-link" href="https://github.com/LuganoPlanB/swissledger-merkle#readme">Read documentation</a></div>
          </article>
          <article class="planb-software-card">
            <div class="planb-software-card__header"><div class="planb-logo-mark" aria-hidden="true">AS</div><p class="planb-card-kicker">Privacy-aware membership</p></div>
            <h3>SwissLedger AnonSet</h3>
            <p>A Semaphore-based on-chain group registry and client for reusable or replay-protected zero-knowledge membership proofs.</p>
            <div class="planb-action-row"><a class="planb-button-link" href="https://github.com/LuganoPlanB/swissledger-anonset">View project</a><a class="planb-text-link" href="https://github.com/LuganoPlanB/swissledger-anonset#readme">Understand proof semantics</a></div>
          </article>
          <article class="planb-software-card">
            <div class="planb-software-card__header"><div class="planb-logo-mark" aria-hidden="true">RC</div><p class="planb-card-kicker">Resilient storage</p></div>
            <h3>Replicore</h3>
            <p>A multi-node key-value service built on Hypercore and Hyperbee, with Raft leadership and append-only replication.</p>
            <div class="planb-action-row"><a class="planb-button-link" href="https://github.com/LuganoPlanB/replicore">View project</a><a class="planb-text-link" href="https://github.com/LuganoPlanB/replicore#readme">Review operating boundaries</a></div>
          </article>
          <article class="planb-software-card">
            <div class="planb-software-card__header"><div class="planb-logo-mark" aria-hidden="true">VT</div><p class="planb-card-kicker">Shared web design</p></div>
            <h3>Plan B Vite Theme</h3>
            <p>A framework-independent visual shell with CSS tokens, page helpers, responsive content patterns, and light and dark themes.</p>
            <div class="planb-action-row"><a class="planb-button-link" href="https://github.com/LuganoPlanB/vite-theme">View project</a><a class="planb-text-link" href="https://luganoplanb.github.io/vite-theme/">Open the component showcase</a></div>
          </article>
        </div>
      </section>

      <section class="planb-panel site-callout" aria-labelledby="contribute-title">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Contribute in public</p>
          <h2 id="contribute-title">Read, question, propose, or build.</h2>
          <p>Open an issue when something is unclear, review an improvement proposal, or contribute code and documentation through the repository where the work lives.</p>
        </div>
        <div class="planb-action-row">
          <a class="planb-button-link" href="https://github.com/LuganoPlanB/LIPs">Start with a proposal</a>
          <a class="planb-text-link" href="https://github.com/LuganoPlanB">Browse all repositories</a>
        </div>
      </section>
    `,
  }),
);

initializePlanBThemeToggle();
