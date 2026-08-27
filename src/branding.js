import "./theme/theme.css";
import "./branding.css";

import {
  createPlanBFooter,
  createPlanBSiteHeader,
  initializePlanBThemeToggle,
} from "./theme/index.js";

const civicImageUrl = new URL(
  "./theme/assets/front_hero_desktop_frame.jpg",
  import.meta.url,
).href;

const palette = [
  ["Lugano Night", "#082952", "Headings, strong text, and primary actions"],
  ["Civic Sky", "#4f97e9", "Structure, interaction, and state"],
  ["Commons Gold", "#ffb604", "One scarce signal of opportunity"],
  ["Warm Canvas", "#fffefa", "Primary, white-first page ground"],
  ["Cool Canvas", "#f3f9ff", "Atmosphere and secondary ground"],
  ["Civic Ink", "#030b20", "Primary light-theme text"],
  ["Civic Mist", "#b0d3f1", "Pale blue layers and soft borders"],
  ["Network Cyan", "#23f5ff", "Electric gradient only"],
  ["Assembly Violet", "#7468ff", "Electric gradient and focus"],
  ["Signal Pink", "#ff5db1", "Electric gradient only"],
  ["Civic Coral", "#e15364", "Dark-theme structural accent"],
  ["Bitcoin Orange", "#f7931a", "Dark-theme exceptional signal"],
  ["Dark Canvas", "#171717", "Optional dark-theme ground"],
];

const llmBrief = `Plan B Foundation brand brief

North star: The Civic Digital Commons — technology that a city and its people can call their own.

Audience: civil society, public servants, Lugano citizens, and hackers. Balance civic clarity with technical credibility. Feel open, capable, curious, grounded, and collective.

Visual system: white-first Warm Canvas (#fffefa); Civic Ink (#030b20) body text; Lugano Night (#082952) headings and actions; Civic Sky (#4f97e9) structure; Commons Gold (#ffb604) as one scarce signal. Electric energy is one coordinated gradient: #ffb604 → #ff5db1 → #7468ff → #23f5ff. Do not scatter those colors independently.

Typography: Inter, Segoe UI, Arial, sans-serif. Use 800 for short display statements and section headings, 700 for titles and navigation, 400 at 1.6 line-height for body copy. Use Consolas or SFMono-Regular only for code and data.

Composition: centered content up to 1180px; generous open edges; 56px section rhythm; 16px grid gaps; lightly layered surfaces; 12px card and 16px panel corners; thin blue-tinted borders; restrained soft shadows. Controls are compact 44px-high pills. Light is the default; dark mode is optional.

Images: show real Lugano, public life, civic spaces, infrastructure, workshops, and people making or learning. Prefer natural daylight, truthful documentary framing, and purposeful crops. Multiple images may form a civic sequence. Avoid generic stock technology, floating coins, hooded hackers, luxury crypto imagery, and military security scenes.

Icons and marks: use crisp authored SVG geometry with a consistent stroke and semantic purpose. Keep silhouettes compact and precise. A small gradient dot or short gradient bar may connect the system. Do not use emoji, doodles, terminal cosplay, or decorative icon grids.

Voice: direct, active, concrete, and public-interest led. Explain the civic consequence before the technical term. Invite learning, testing, questioning, and contribution without hype.

Avoid: bunker language, crypto-bro aesthetics, bureaucratic formality, marketing claims, ornamental statistics, glossy product mockups, neon-on-black as the default, and too many competing accent colors.`;

/** Renders a color as a real design token rather than a decorative sample. */
function renderSwatch([name, value, role]) {
  const darkText = ["#fffefa", "#f3f9ff", "#b0d3f1", "#ffb604", "#23f5ff"].includes(value);

  return `
    <li class="branding-swatch${darkText ? " branding-swatch--dark-text" : ""}" style="--swatch: ${value}">
      <div class="branding-swatch__color" aria-hidden="true"></div>
      <div class="branding-swatch__copy">
        <strong>${name}</strong>
        <code>${value}</code>
        <span>${role}</span>
      </div>
    </li>
  `;
}

/** Creates the page's own editorial hero while preserving the shared theme control. */
function createBrandHero() {
  const hero = document.createElement("header");

  hero.className = "branding-hero";
  hero.innerHTML = `
    <div class="planb-container branding-hero__inner">
      <div class="branding-hero__copy">
        <h1>Build for the Civic Digital Commons.</h1>
        <p class="branding-hero__lede">A shared house style for images, icons, interfaces, and words that belong to Lugano's civic and technical culture.</p>
      </div>
      <div class="branding-hero__system" aria-label="Core brand colors">
        <span class="branding-hero__night">Lugano Night</span>
        <span class="branding-hero__sky">Civic Sky</span>
        <span class="branding-hero__gold">Commons Gold</span>
        <span class="branding-hero__energy">Network energy</span>
      </div>
      <button type="button" class="planb-theme-toggle" data-planb-theme-toggle aria-pressed="false" aria-live="polite"></button>
    </div>
  `;

  return hero;
}

const siteHeader = createPlanBSiteHeader({
  brand: "Plan B Foundation",
  navItems: [
    { label: "Principles", href: "#principles" },
    { label: "Color", href: "#color" },
    { label: "Type", href: "#type" },
    { label: "Making", href: "#making" },
  ],
  action: { label: "Back to foundation", href: "/" },
});

const footer = createPlanBFooter({
  brand: "Plan B Foundation",
  summary: "A living reference for one coherent Civic Digital Commons.",
  groups: [
    {
      title: "Reference",
      links: [
        { label: "Foundation website", href: "/" },
        { label: "Copy the maker brief", href: "#maker-brief" },
      ],
    },
    {
      title: "Build",
      links: [
        { label: "Shared Vite theme", href: "https://github.com/LuganoPlanB/vite-theme" },
      ],
    },
  ],
  meta: "This page documents the currently shipped Plan B Foundation website and shared Vite theme.",
});

const shell = document.createElement("div");
const main = document.createElement("main");

shell.className = "planb-page-shell";
main.className = "planb-container branding-main";
main.innerHTML = `
  <section class="branding-section branding-principles" id="principles" aria-labelledby="principles-title">
    <div class="branding-section__heading">
      <h2 id="principles-title">One foundation, four qualities.</h2>
      <p>The system should feel open, capable, curious, and grounded. It gives serious civic work enough structure without closing the door on people who are still learning.</p>
    </div>
    <div class="branding-principles__statement">
      <p>Technology that a city and its people can call their own.</p>
    </div>
    <dl class="branding-qualities">
      <div><dt>Open</dt><dd>White space, legible language, accessible interaction, public participation.</dd></div>
      <div><dt>Capable</dt><dd>Decisive hierarchy, precise geometry, credible technical detail.</dd></div>
      <div><dt>Curious</dt><dd>Electric signals, questions, prototypes, and room to explore.</dd></div>
      <div><dt>Grounded</dt><dd>Real places, real people, concrete public needs, measured claims.</dd></div>
    </dl>
    <div class="branding-boundaries">
      <h3>What this is not</h3>
      <p>No bunker language. No crypto-bro spectacle. No bureaucratic distance. No marketing theatre.</p>
    </div>
  </section>

  <section class="branding-section" id="color" aria-labelledby="color-title">
    <div class="branding-section__heading branding-section__heading--split">
      <div>
        <h2 id="color-title">White commons, one signal.</h2>
        <p>Begin with Warm Canvas, Civic Ink, Lugano Night, and Civic Sky. Then choose either Commons Gold or the electric gradient for the composition's exceptional signal.</p>
      </div>
      <div class="branding-gradient" aria-label="Network energy gradient">
        <span></span>
        <code>90deg · gold → pink → violet → cyan</code>
      </div>
    </div>
    <ul class="branding-palette" aria-label="Plan B Foundation color tokens">
      ${palette.map(renderSwatch).join("")}
    </ul>
    <p class="branding-rule"><strong>Dark mode is an alternative, not the identity.</strong> Use Dark Canvas, warm charcoal panels, white text, Civic Coral, and Bitcoin Orange while keeping the electric trio stable.</p>
  </section>

  <section class="branding-section" id="type" aria-labelledby="type-title">
    <div class="branding-section__heading">
      <h2 id="type-title">Weight before ornament.</h2>
      <p>One robust sans-serif keeps public information direct and technical material credible. Create hierarchy with scale, weight, spacing, and measure—not decorative font pairing.</p>
    </div>
    <div class="branding-type-specimen">
      <p class="branding-type-specimen__display">A city can govern its digital future.</p>
      <div class="branding-type-specimen__details">
        <p><strong>Display and headings</strong><span>Inter 800 · compact line-height · short statements</span></p>
        <p><strong>Titles and navigation</strong><span>Inter 700 · concise and scannable</span></p>
        <p><strong>Body</strong><span>Inter 400 · 1.6 line-height · 65–75 characters</span></p>
        <p><strong>Code and data</strong><span><code>Consolas / SFMono-Regular</code> · never as costume</span></p>
      </div>
    </div>
  </section>

  <section class="branding-section" aria-labelledby="composition-title">
    <div class="branding-section__heading">
      <h2 id="composition-title">Lightly layered. Gently rounded. Quietly tactile.</h2>
      <p>Keep the outer frame open and place density inside readable structures. Surfaces should explain grouping and interaction rather than decorate empty space.</p>
    </div>
    <dl class="branding-measures">
      <div><dt>1180px</dt><dd>Maximum content width</dd></div>
      <div><dt>56px</dt><dd>Section rhythm</dd></div>
      <div><dt>16px</dt><dd>Repeating grid gap</dd></div>
      <div><dt>12 / 16px</dt><dd>Card / panel radius</dd></div>
      <div><dt>44px</dt><dd>Minimum control height</dd></div>
    </dl>
    <div class="branding-surface-sample">
      <div>
        <strong>Open edge</strong>
        <p>Give serious content room around it.</p>
      </div>
      <div>
        <strong>Quiet lift</strong>
        <p>Use a faint tonal shift and restrained ambient shadow.</p>
      </div>
      <a class="planb-button-link" href="#maker-brief">Use the maker brief</a>
    </div>
  </section>

  <section class="branding-section" id="making" aria-labelledby="making-title">
    <div class="branding-section__heading">
      <h2 id="making-title">Make the place and purpose visible.</h2>
      <p>Images, icons, and copy should make public-interest technology tangible before they make it impressive.</p>
    </div>
    <div class="branding-making">
      <figure class="branding-photo">
        <img src="${civicImageUrl}" alt="Aerial view of central Lugano with the orange Plan B marker." loading="lazy" decoding="async" />
        <figcaption>Use truthful civic context: Lugano, public space, infrastructure, workshops, learning, and people making together. Multiple images may form a sequence.</figcaption>
      </figure>
      <div class="branding-making__guidance">
        <article>
          <h3>Photography and generated images</h3>
          <p>Prefer natural daylight, documentary framing, purposeful crops, and recognizable local context. Avoid floating coins, anonymous server rooms, hooded hackers, luxury crypto imagery, and military security scenes.</p>
        </article>
        <article>
          <h3>Icons and marks</h3>
          <p>Use crisp authored SVG geometry, one consistent stroke, compact silhouettes, and semantic purpose. A small gradient dot or short bar can connect the system. Avoid emoji, doodles, and decorative icon grids.</p>
        </article>
        <article>
          <h3>Voice and content</h3>
          <p>Write directly and actively. Explain the civic consequence before the technical term. Invite people to learn, test, question, and contribute; never manufacture urgency or hype.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="branding-section branding-maker-brief" id="maker-brief" aria-labelledby="maker-brief-title">
    <div class="branding-section__heading branding-section__heading--split">
      <div>
        <h2 id="maker-brief-title">Give this brief to a maker or model.</h2>
        <p>Use it as the starting context for image generation, icon design, interface work, or editorial copy. Add the concrete audience, format, and task after it.</p>
      </div>
      <button class="branding-copy" type="button" data-copy-brief>Copy style brief</button>
    </div>
    <pre class="branding-brief"><code data-brief-output></code></pre>
  </section>
`;

shell.append(siteHeader, createBrandHero(), main, footer);
document.querySelector("#app").replaceChildren(shell);
document.querySelector("[data-brief-output]").textContent = llmBrief;

const copyButton = document.querySelector("[data-copy-brief]");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(llmBrief);
    copyButton.textContent = "Brief copied";
  } catch {
    copyButton.textContent = "Copy failed — select the brief";
  }
});

initializePlanBThemeToggle();
