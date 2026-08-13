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
    { label: "Mandate", href: "#mandate" },
    { label: "Pillars", href: "#pillars" },
    { label: "Participate", href: "#participate" },
    { label: "Public work", href: "#public-work" },
  ],
  action: { label: "Explore GitHub", href: githubOrganization },
});

const footer = createPlanBFooter({
  brand: "Plan B Foundation",
  summary:
    "Public-interest research, open knowledge, and reusable technology for a sovereign and resilient digital Lugano.",
  groups: [
    {
      title: "Explore",
      links: [
        { label: "Mandate", href: "#mandate" },
        { label: "Five pillars", href: "#pillars" },
        { label: "Public work", href: "#public-work" },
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
  meta: "Learn, experiment, participate, scale, and replicate in the public interest.",
});

const app = document.querySelector("#app");

app.replaceChildren(
  createPlanBPageShell({
    siteHeader,
    header: createPlanBHeader({
      eyebrow: "Plan ₿ | Phase II · Lugano 2026–2030",
      title: "Digital sovereignty, built in the public interest",
      lede:
        "Plan B Foundation turns Lugano's ambition for resilient, interoperable digital infrastructure into applied research, open knowledge, and practical tools that people, institutions, academia, and businesses can shape together.",
    }),
    footer,
    mainContent: `
      <section class="planb-panel site-intro" id="mandate">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Our mandate</p>
          <h2>A living lab for a city that can govern its digital future.</h2>
          <p>
            Plan B began by testing Bitcoin payments as a concrete urban use case. Its next
            phase broadens that practical work to digital sovereignty and resilience: reducing
            critical dependencies, strengthening operational continuity, and improving the
            City's capacity to make informed decisions about its own digital transformation.
          </p>
        </div>
        <p class="site-intro__note">
          Lugano is the Living Lab. The Foundation supports a public-interest space where the
          City, citizens, academia, businesses, and technology partners can learn, test, and
          co-create—without transferring public governance to a private actor.
        </p>
      </section>

      <section class="planb-panel planb-grid" aria-label="Purpose and scope">
        <article class="planb-card">
          <h3>Sovereign infrastructure</h3>
          <p>Develop modular, interoperable digital systems that reduce lock-in and support continuity of essential services.</p>
        </article>
        <article class="planb-card">
          <h3>Research and innovation</h3>
          <p>Advance blockchain, AI, distributed systems, peer-to-peer technology, and deep tech with independent academic partners.</p>
        </article>
        <article class="planb-card">
          <h3>A digital real economy</h3>
          <p>Explore public services, trade, finance, and supply chains through useful, regulated, and verifiable applications.</p>
        </article>
        <article class="planb-card">
          <h3>Resilience by design</h3>
          <p>Raise the standard for cybersecurity, privacy, data protection, and operational preparedness across the local ecosystem.</p>
        </article>
      </section>

      <section class="planb-panel" id="pillars">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Five pillars of cooperation</p>
          <h2>One program, from institutional rails to resilient urban services.</h2>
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
            <p>Prototype distributed networks, storage, computing, cybersecurity, and privacy technologies for autonomous, dependable urban services.</p>
          </article>
        </div>
      </section>

      <section class="planb-panel" aria-labelledby="safeguards-title">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Principles and safeguards</p>
          <h2 id="safeguards-title">How we build matters as much as what we build.</h2>
          <p>
            Every initiative must serve a measurable public benefit and comply with applicable
            law. Pilots are assessed for impact, risk, benefit, sustainability, and fitness before
            they scale; research remains scientifically independent.
          </p>
        </div>
        <div class="planb-logo-grid">
          <article class="planb-logo-card">
            <div class="planb-logo-mark" aria-hidden="true">01</div>
            <div>
              <h3>Open and interoperable</h3>
              <p>Prefer open standards, modular design, technological neutrality, and solutions that reduce lock-in.</p>
            </div>
          </article>
          <article class="planb-logo-card">
            <div class="planb-logo-mark" aria-hidden="true">02</div>
            <div>
              <h3>Secure and private</h3>
              <p>Design for cybersecurity and data protection from the start, with safeguards proportionate to real risks.</p>
            </div>
          </article>
          <article class="planb-logo-card">
            <div class="planb-logo-mark" aria-hidden="true">03</div>
            <div>
              <h3>Transparent and accountable</h3>
              <p>Define responsibilities, timelines, costs, reporting, and measurable outcomes appropriate to each initiative.</p>
            </div>
          </article>
          <article class="planb-logo-card">
            <div class="planb-logo-mark" aria-hidden="true">04</div>
            <div>
              <h3>Ethical and sustainable</h3>
              <p>Act with integrity, honesty, fairness, and continuous improvement across social, economic, and environmental impacts.</p>
            </div>
          </article>
        </div>
      </section>

      <section class="planb-panel" id="participate">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Participate</p>
          <h2>Turn digital awareness into practical capability.</h2>
          <p>
            Join through a proposal, applied research, education, a workshop, or an open-source
            implementation. Participation should make the technology and its governance easier
            to understand—and leave behind tools others can use.
          </p>
        </div>
        <div class="planb-logo-grid">
          <article class="planb-logo-card">
            <div class="planb-logo-mark" aria-hidden="true">01</div>
            <div>
              <h3>Propose</h3>
              <p>Describe the public need, affected people, alternatives, safeguards, and measurable result through a Lugano Improvement Proposal.</p>
            </div>
          </article>
          <article class="planb-logo-card">
            <div class="planb-logo-mark" aria-hidden="true">02</div>
            <div>
              <h3>Explore</h3>
              <p>Compare technologies, question dependencies, and build platform literacy before committing to an implementation.</p>
            </div>
          </article>
          <article class="planb-logo-card">
            <div class="planb-logo-mark" aria-hidden="true">03</div>
            <div>
              <h3>Experiment and learn</h3>
              <p>Prototype in a controlled setting, measure impact and risk, and publish evidence, code, tutorials, and operating limits.</p>
            </div>
          </article>
        </div>
      </section>

      <section class="planb-panel" aria-labelledby="ecosystem-title">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">The ecosystem in practice</p>
          <h2 id="ecosystem-title">Knowledge, enterprise, and public capability grow together.</h2>
          <p>
            Technology is only useful when people can understand it, institutions can govern it,
            and the local economy can adopt it responsibly. The wider Plan B mandate therefore
            connects infrastructure with education, convening, entrepreneurship, and public service.
          </p>
        </div>
        <div class="planb-grid">
          <article class="planb-card">
            <h3>Education and applied research</h3>
            <p>Work with universities, research centers, and local institutions on Bitcoin, open protocols, AI, privacy, cybersecurity, and digital governance.</p>
          </article>
          <article class="planb-card">
            <h3>Entrepreneurship and adoption</h3>
            <p>Help startups, established businesses, and public administrations turn sound research into services for Lugano and solutions with wider relevance.</p>
          </article>
          <article class="planb-card">
            <h3>Dialogue and international exchange</h3>
            <p>Use the annual Plan ₿ Forum, public events, workshops, and open repositories to bring local experience into a global conversation.</p>
          </article>
          <article class="planb-card">
            <h3>Responsible local infrastructure</h3>
            <p>Explore peer-to-peer finance, efficient settlement, public-service technology, and energy-aware infrastructure with legal, social, and environmental sustainability in view.</p>
          </article>
        </div>
        <p class="site-intro__note">
          Practical outputs may include a regularly updated Digital Survival Kit, a Platform
          Literacy Guide, and a Digital Pact with measurable commitments for citizens,
          businesses, institutions, and public administration.
        </p>
      </section>

      <section class="planb-panel" aria-labelledby="working-loop-title">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Living Lab method</p>
          <h2 id="working-loop-title">Learn, experiment, participate—then scale what proves its value.</h2>
        </div>
        <ol class="planb-timeline" aria-label="Foundation working loop">
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Learn</span>
            <div>
              <h3>Build shared understanding</h3>
              <p>Frame the public need, strengthen digital skills, and examine governance and technical choices before selecting a solution.</p>
            </div>
          </li>
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Experiment</span>
            <div>
              <h3>Prototype with safeguards</h3>
              <p>Start small, define responsibilities, and assess evidence, risk, compliance, security, and benefit in a real operating context.</p>
            </div>
          </li>
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Participate</span>
            <div>
              <h3>Review in the open</h3>
              <p>Invite citizens, institutions, academia, and businesses to question results and improve the work through dialogue and contribution.</p>
            </div>
          </li>
          <li class="planb-timeline__item">
            <span class="site-timeline-step">Scale</span>
            <div>
              <h3>Replicate what works</h3>
              <p>When a pilot demonstrates value, sustainability, and compliance, publish a modular result the City and other communities can adapt.</p>
            </div>
          </li>
        </ol>
      </section>

      <section class="planb-panel" id="public-work">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Open knowledge</p>
          <h2>Public records for decisions, learning, and reuse.</h2>
          <p>These living resources turn participation into durable knowledge and connect the five pillars with practical technical choices.</p>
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
            <a class="planb-text-link" href="https://github.com/LuganoPlanB/LIPs">Browse the proposals</a>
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
            <a class="planb-text-link" href="https://github.com/LuganoPlanB/tech-radar">Explore the radar source</a>
          </article>
        </div>
      </section>

      <section class="planb-panel" id="software">
        <div class="planb-section-heading">
          <p class="planb-eyebrow">Open-source software</p>
          <h2>Working software for sovereign and resilient services.</h2>
          <p>
            These projects turn the pillars into inspectable experiments. Each repository is the
            authoritative source for readiness, limitations, releases, and operating instructions.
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
          <h2 id="contribute-title">Help Lugano learn by doing.</h2>
          <p>Question an assumption, review a proposal, contribute research or code, improve a tutorial, or help test whether a pilot delivers a safe and measurable public benefit.</p>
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
