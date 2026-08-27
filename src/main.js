import "./theme/theme.css";
import "./style.css";

import {
  createPlanBFooter,
  createPlanBHeader,
  createPlanBPageShell,
  createPlanBSiteHeader,
  initializePlanBThemeToggle,
} from "./theme/index.js";

const heroImages = [
  {
    src: new URL("./theme/assets/front_hero_desktop_frame.jpg", import.meta.url).href,
    alt: "Aerial view of central Lugano with the orange Plan B marker.",
  },
];

/** Creates the site-specific hero composition with an extensible civic image stage. */
function createSiteHero(headerContent, images) {
  const hero = createPlanBHeader(headerContent);
  const inner = hero.querySelector(".planb-hero__inner");
  const copy = document.createElement("div");
  const media = document.createElement("div");
  const action = document.createElement("a");

  hero.classList.add("site-hero");
  copy.className = "site-hero__copy";
  media.className = "site-hero__media";
  media.setAttribute("role", "group");
  media.setAttribute("aria-label", "Lugano in context");
  action.className = "planb-button-link site-hero__action";
  action.href = "#mandate";
  action.textContent = "Understand the work";

  for (const selector of [".planb-eyebrow", "h1", ".planb-lede"]) {
    copy.append(hero.querySelector(selector));
  }
  copy.append(action);

  images.forEach((item, index) => {
    const figure = document.createElement("figure");
    const image = document.createElement("img");

    figure.className = "site-hero__image";
    image.src = item.src;
    image.alt = item.alt;
    image.decoding = "async";
    image.loading = index === 0 ? "eager" : "lazy";
    image.fetchPriority = index === 0 ? "high" : "auto";
    figure.append(image);
    media.append(figure);
  });

  inner.prepend(copy);
  inner.append(media);

  return hero;
}

const siteHeader = createPlanBSiteHeader({
  brand: "Plan B Foundation",
  navItems: [
    { label: "Mandate", href: "#mandate" },
    { label: "Pillars", href: "#pillars" },
    { label: "Public work", href: "#public-work" },
  ],
  action: { label: "Understand the work", href: "#mandate" },
});

const footer = createPlanBFooter({
  brand: "Plan B Foundation",
  summary:
    "Public-interest research, open knowledge, and reusable technology.",
  groups: [
    {
      title: "Explore",
      links: [
        { label: "Mandate", href: "#mandate" },
        { label: "Five pillars", href: "#pillars" },
        { label: "Public work", href: "#public-work" },
        { label: "Brand guide", href: "/branding/" },
      ],
    },
    {
      title: "Contribute",
      links: [
        { label: "Improvement proposals", href: "https://plan-b.foundation/LIPs" },
        { label: "Technology radar", href: "https://plan-b.foundation/tech-radar" },
      ],
    },
  ],
  meta: "Content is licensed under the Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License.",
});

const app = document.querySelector("#app");

app.replaceChildren(
  createPlanBPageShell({
    siteHeader,
    header: createSiteHero(
      {
        eyebrow: "Plan ₿ | Phase II · Lugano 2026–2030",
        title: "Digital sovereignty, built in the public interest",
        lede:
          "Plan B Foundation turns Lugano's ambition for resilient, interoperable digital infrastructure into applied research, open knowledge, and practical tools that people, institutions, academia, and businesses can shape together.",
      },
      heroImages,
    ),
    footer,
    mainContent: `
      <section class="planb-panel site-intro" id="mandate">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Our mandate</p>
          <h2>A city that can govern its digital future.</h2>
          <p>

            Plan B began by testing Bitcoin payments as a concrete
            urban use case: today even city taxes can be paid with
            crypto. Our next phase broadens that practical work to
            digital sovereignty and resilience: reducing critical
            dependencies, strengthening operational continuity, and
            improving Lugano's capacity to make informed decisions
            about its future adoption of innovative technologies.

          </p>
        </div>
        <p class="site-intro__note">

          Our foundation supports a public-interest space where
          citizens, academia, businesses, and technology partners can
          learn, test, and co-create.

        </p>
        <div class="site-purpose-grid" aria-label="Purpose and scope">
          <article class="site-purpose-item">
            <h3>Sovereign infrastructure</h3>
            <p>Develop modular, interoperable digital systems that reduce lock-in and support continuity of essential services.</p>
          </article>
          <article class="site-purpose-item">
            <h3>Research and innovation</h3>
            <p>Advance blockchain, AI, distributed systems, peer-to-peer technology, and deep tech with independent academic partners.</p>
          </article>
          <article class="site-purpose-item">
            <h3>A digital real economy</h3>
            <p>Explore public services, trade, finance, and supply chains through useful, regulated, and verifiable applications.</p>
          </article>
          <article class="site-purpose-item">
            <h3>Resilience by design</h3>
            <p>Raise the standard for cybersecurity, privacy, data protection, and operational preparedness across the local ecosystem.</p>
          </article>
        </div>
      </section>

      <section class="planb-panel" id="pillars">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Five pillars of cooperation</p>
          <h2>From institutional rails to resilient urban services.</h2>
          <p>
            The Foundation's work is oriented by the five connected pillars of Plan ₿ Phase II.
            Each begins with a concrete need and can advance through research, education,
            prototypes, and carefully governed implementation.
          </p>
        </div>
        <div class="planb-grid">
          <article class="planb-card">
            <p class="planb-card-kicker">Pillar I</p>
            <h3>Institutional infrastructure</h3>
            <p>Develop SwissLedger for digital assets, real-world tokenization, open-protocol research, and programmable settlement in controlled environments.</p>
          </article>
          <article class="planb-card">
            <p class="planb-card-kicker">Pillar II</p>
            <h3>Digital trade and commodities</h3>
            <p>Position Lugano as a hub for regulated digital trade, traceable settlement, tokenized documentation, and automated trade flows.</p>
          </article>
          <article class="planb-card">
            <p class="planb-card-kicker">Pillar III</p>
            <h3>Sovereign digital identity</h3>
            <p>Build voluntary, privacy-preserving identity, civic wallets, and zero-knowledge services for citizens, businesses, and institutions.</p>
          </article>
          <article class="planb-card">
            <p class="planb-card-kicker">Pillar IV</p>
            <h3>Local AI and autonomous agents</h3>
            <p>Explore decentralized AI infrastructure and responsible agents that connect identity, services, and programmable payments.</p>
          </article>
          <article class="planb-card">
            <p class="planb-card-kicker">Pillar V</p>
            <h3>A resilient digital city</h3>
            <p>Prototype distributed networks, storage, computing, cybersecurity, and privacy technologies for autonomous, reliable urban services.</p>
          </article>
        </div>
      </section>

      <section class="planb-panel" aria-labelledby="safeguards-title">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Principles and safeguards</p>
          <h2 id="safeguards-title">Why and how we build matters as much as what we build.</h2>
          <p>
            Every initiative must serve a measurable public benefit and comply with applicable
            law. Pilots are assessed for impact, risk, benefit, sustainability, and fitness before
            they scale; research remains scientifically independent.
          </p>
        </div>
        <div class="planb-logo-grid">
          <article class="planb-logo-card">
            <h3 class="planb-logo-mark">Open</h3>
            <div>
              <p>Prefer open standards, modular design, technological neutrality, and solutions that reduce lock-in.</p>
            </div>
          </article>
          <article class="planb-logo-card">
            <h3 class="planb-logo-mark">Safe</h3>
            <div>
              <p>Design for privacy and cybersecurity from the start, with safeguards proportionate to real risks.</p>
            </div>
          </article>
          <article class="planb-logo-card">
            <h3 class="planb-logo-mark">Scale</h3>
            <div>
              <p>Use real data, objective evaluation, and measurable outcomes across social, economic, and environmental impact.</p>
            </div>
          </article>
        </div>
      </section>

      <section class="planb-panel" aria-labelledby="working-loop-title">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Living Lab method</p>
          <h2 id="working-loop-title">Learn, experiment, participate. Then scale what proves its value.</h2>
        </div>
        <ol class="planb-timeline" aria-label="Foundation working loop">
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Learn</span>
            <div>
              <h3>Build common understanding</h3>
              <p>Frame the public need, strengthen digital skills, and build consciousness before selecting a solution.</p>
            </div>
          </li>
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Test</span>
            <div>
              <h3>Prototype with safeguards</h3>
              <p>Start small, define responsibilities, and assess evidence, risk, compliance, security, and benefit in a real operating context.</p>
            </div>
          </li>
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Hack</span>
            <div>
              <h3>Review in the open</h3>
              <p>Systematic user co-creation, question results and improve the work through dialogue and contribution.</p>
            </div>
          </li>
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Scale</span>
            <div>
              <h3>Replicate what works</h3>
              <p>When value, sustainability, and compliance are in place, facilitate adoption by citizens, institutions, and businesses.</p>
            </div>
          </li>
        </ol>
      </section>

      <section class="planb-panel" id="public-work">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Open knowledge</p>
          <h2>No value through obscurity.</h2>
          <p>Living resources turn participation into durable knowledge and connect the five pillars with practical technical choices.</p>
        </div>
        <div class="planb-publication-grid">
          <article class="planb-publication-card">
            <p class="planb-card-kicker">Public process · Versioned</p>
            <h3>Lugano Improvement Proposals</h3>
            <p>Reviewable documents for needs, alternatives, safeguards, and improvements to Lugano's digital infrastructure and public processes.</p>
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
            <a class="planb-text-link" href="https://plan-b.foundation/LIPs">Browse the proposals</a>
          </article>
          <article class="planb-publication-card">
            <p class="planb-card-kicker">Living reference · Maintained</p>
            <h3>Technology Radar</h3>
            <p>A structured view of technologies and practices that helps teams compare maturity, dependencies, and strategic fit before adoption.</p>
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
            <a class="planb-text-link" href="https://plan-b.foundation/tech-radar">Explore the radar</a>
          </article>
        </div>
      </section>

      <section class="planb-panel site-projects" id="software">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Free and open-source software</p>
          <h2>Open tools for public-interest digital infrastructure.</h2>
          <p>
            These projects explore building blocks for verifiable, privacy-preserving, and
            resilient public services. Start with the civic question, then follow a project for
            its implementation details.
          </p>
        </div>
        <div class="planb-software-grid site-project-grid">
          <article class="planb-software-card">
            <div class="planb-software-card__header"><div class="planb-logo-mark" aria-hidden="true">SF</div><p class="planb-card-kicker">Developer toolchain</p></div>
            <h3>SwissLedger Foundry</h3>
            <dl class="planb-meta-list">
              <div>
                <dt>Public need</dt>
                <dd>Teams need a safe way to test smart-contract services before deployment.</dd>
              </div>
              <div>
                <dt>Civic value</dt>
                <dd>Shared tooling makes experiments easier to inspect, repeat, and compare.</dd>
              </div>
              <div>
                <dt>Technical approach</dt>
                <dd>A SwissLedger distribution of Forge, Cast, Anvil, and Chisel for Solidity development.</dd>
              </div>
            </dl>
            <div class="planb-action-row"><a class="planb-button-link" href="https://plan-b.foundation/swissledger-foundry">Explore SwissLedger Foundry</a><a class="planb-text-link" href="https://plan-b.foundation/swissledger-foundry#readme">Read technical documentation</a></div>
          </article>
          <article class="planb-software-card">
            <div class="planb-software-card__header"><div class="planb-logo-mark" aria-hidden="true">SM</div><p class="planb-card-kicker">Verifiable sets</p></div>
            <h3>Merkle contracts</h3>
            <dl class="planb-meta-list">
              <div>
                <dt>Public need</dt>
                <dd>Services sometimes need to verify that a record belongs to an approved set.</dd>
              </div>
              <div>
                <dt>Civic value</dt>
                <dd>Verifiable membership supports consistent checks without copying the full set into every service.</dd>
              </div>
              <div>
                <dt>Technical approach</dt>
                <dd>An active-root registry and local client verify membership in Merkle tree sets.</dd>
              </div>
            </dl>
            <div class="planb-action-row"><a class="planb-button-link" href="https://plan-b.foundation/swissledger-merkle">Explore Merkle contracts</a><a class="planb-text-link" href="https://plan-b.foundation/swissledger-merkle#readme">Read technical documentation</a></div>
          </article>
          <article class="planb-software-card">
            <div class="planb-software-card__header"><div class="planb-logo-mark" aria-hidden="true">AS</div><p class="planb-card-kicker">ZK membership</p></div>
            <h3>AnonSet contracts</h3>
            <dl class="planb-meta-list">
              <div>
                <dt>Public need</dt>
                <dd>A service may need to confirm eligibility without learning a person's identity.</dd>
              </div>
              <div>
                <dt>Civic value</dt>
                <dd>Privacy-preserving proofs can separate participation from unnecessary disclosure.</dd>
              </div>
              <div>
                <dt>Technical approach</dt>
                <dd>An on-chain group registry supports reusable, replay-protected zero-knowledge membership proofs.</dd>
              </div>
            </dl>
            <div class="planb-action-row"><a class="planb-button-link" href="https://plan-b.foundation/swissledger-anonset">Explore AnonSet contracts</a><a class="planb-text-link" href="https://plan-b.foundation/swissledger-anonset#readme">Read technical documentation</a></div>
          </article>
          <article class="planb-software-card">
            <div class="planb-software-card__header"><div class="planb-logo-mark" aria-hidden="true">RC</div><p class="planb-card-kicker">Resilient storage</p></div>
            <h3>Replicore</h3>
            <dl class="planb-meta-list">
              <div>
                <dt>Public need</dt>
                <dd>Local digital services should continue when one storage node is unavailable.</dd>
              </div>
              <div>
                <dt>Civic value</dt>
                <dd>Replicated data reduces dependence on a single machine and supports recovery.</dd>
              </div>
              <div>
                <dt>Technical approach</dt>
                <dd>A multi-node key-value service uses Hypercore, Hyperbee, Raft leadership, and append-only replication.</dd>
              </div>
            </dl>
            <div class="planb-action-row"><a class="planb-button-link" href="https://plan-b.foundation/replicore">Explore Replicore</a><a class="planb-text-link" href="https://plan-b.foundation/replicore#readme">Read technical documentation</a></div>
          </article>
        </div>
      </section>

      <section class="planb-panel site-callout" aria-labelledby="contribute-title">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Contribute in public</p>
          <h2 id="contribute-title">Help Lugano learn by doing.</h2>
          <p>Question an assumption, review a proposal, contribute research or code, improve a tutorial, or help test whether a pilot delivers a safe and measurable public benefit.</p>
        </div>
        <div class="planb-action-row">
          <a class="planb-button-link" href="https://plan-b.foundation/LIPs">Start with a proposal</a>
        </div>
      </section>
    `,
  }),
);

initializePlanBThemeToggle();
