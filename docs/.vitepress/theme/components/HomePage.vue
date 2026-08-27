<script setup>
import { computed } from "vue";
import { useData } from "vitepress";
import content from "../../../../test/fixtures/homepage-content.json";

const region = (id) => content.regions.find((item) => item.id === id);
const header = region("site-header");
const hero = region("hero");
const mandate = region("mandate");
const pillars = region("pillars");
const safeguards = region("safeguards");
const workingLoop = region("working-loop");
const publicWork = region("public-work");
const software = region("software");
const contribute = region("contribute");
const footer = region("footer");
const links = content.links;
const pairs = (copy, start) => Array.from({ length: (copy.length - start) / 2 }, (_, index) => copy.slice(start + index * 2, start + index * 2 + 2));
const triples = (copy, start) => Array.from({ length: (copy.length - start) / 3 }, (_, index) => copy.slice(start + index * 3, start + index * 3 + 3));
const purposeItems = pairs(mandate.copy, 3);
const pillarItems = triples(pillars.copy, 2);
const safeguardItems = pairs(safeguards.copy, 2);
const workingSteps = triples(workingLoop.copy, 1);
const publications = [
  { kicker: publicWork.copy[2], title: publicWork.copy[3], description: publicWork.copy[4], meta: [[publicWork.copy[5], publicWork.copy[6]], [publicWork.copy[7], publicWork.copy[8]]], link: links[6] },
  { kicker: publicWork.copy[10], title: publicWork.copy[11], description: publicWork.copy[12], meta: [["Format", publicWork.copy[13]], [publicWork.copy[14], publicWork.copy[15]]], link: links[7] },
];
const softwareProjects = [
  { mark: "SF", kicker: software.copy[2], title: software.copy[3], meta: pairs(software.copy, 4).slice(0, 3), links: links.slice(8, 10) },
  { mark: "SM", kicker: software.copy[12], title: software.copy[13], meta: [["Public need", software.copy[14]], ["Civic value", software.copy[15]], ["Technical approach", software.copy[16]]], links: links.slice(10, 12) },
  { mark: "AS", kicker: software.copy[18], title: software.copy[19], meta: [["Public need", software.copy[20]], ["Civic value", software.copy[21]], ["Technical approach", software.copy[22]]], links: links.slice(12, 14) },
  { mark: "RC", kicker: software.copy[24], title: software.copy[25], meta: [["Public need", software.copy[26]], ["Civic value", software.copy[27]], ["Technical approach", software.copy[28]]], links: links.slice(14, 16) },
];
const { isDark } = useData();
const themeTarget = computed(() => (isDark.value ? "light" : "dark"));
const switchLabel = computed(() => `Switch to ${themeTarget.value} mode`);
const toggleAppearance = () => { isDark.value = !isDark.value; };
</script>

<template>
  <header id="site-header" class="planb-site-header" role="banner">
    <div class="planb-site-header__inner">
      <a class="planb-site-brand" :href="links[0].href">{{ header.heading }}</a>
      <nav class="planb-site-nav" aria-label="Primary">
        <a v-for="link in links.slice(1, 4)" :key="link.label" :href="link.href">{{ link.label }}</a>
      </nav>
      <button class="planb-theme-toggle" type="button" role="switch" data-planb-theme-toggle :data-theme-target="themeTarget" :data-active-theme="isDark ? 'dark' : 'light'" :aria-checked="isDark" :aria-label="switchLabel" :title="switchLabel" @click="toggleAppearance">
        <span aria-hidden="true">Appearance</span>
      </button>
      <a class="planb-header-action" :href="links[4].href">{{ links[4].label }}</a>
    </div>
  </header>

  <main id="content" class="planb-home" tabindex="-1">
    <div id="hero" class="planb-hero site-hero" role="region" aria-labelledby="hero-title">
      <div class="planb-hero__overlay" aria-hidden="true"></div>
      <div class="planb-hero__inner">
        <div class="site-hero__copy">
          <p class="planb-eyebrow">{{ hero.copy[0] }}</p>
          <h1 id="hero-title">{{ hero.heading }}</h1>
          <p class="planb-lede">{{ hero.copy[1] }}</p>
          <a class="planb-button-link site-hero__action" :href="links[5].href">{{ links[5].label }}</a>
        </div>
        <figure class="site-hero__image">
          <img src="/front_hero_desktop_frame.jpg" :alt="hero.image.alt" width="1280" height="800" decoding="async" fetchpriority="high" />
        </figure>
      </div>
    </div>

    <section id="mandate" class="planb-panel site-intro" aria-labelledby="mandate-title">
      <div class="planb-section-heading">
        <p class="planb-eyebrow">{{ mandate.copy[0] }}</p>
        <h2 id="mandate-title">{{ mandate.heading }}</h2>
        <p>{{ mandate.copy[1] }}</p>
      </div>
      <p class="site-intro__note">{{ mandate.copy[2] }}</p>
      <div class="site-purpose-grid" aria-label="Purpose and scope">
        <article v-for="([title, description]) in purposeItems" :key="title" class="site-purpose-item"><h3>{{ title }}</h3><p>{{ description }}</p></article>
      </div>
      <div class="planb-action-row"><a class="planb-text-link" href="/foundation/">Learn more about the Foundation</a></div>
    </section>

    <section id="pillars" class="planb-panel" aria-labelledby="pillars-title">
      <div class="planb-section-heading"><p class="planb-eyebrow">{{ pillars.copy[0] }}</p><h2 id="pillars-title">{{ pillars.heading }}</h2><p>{{ pillars.copy[1] }}</p></div>
      <div class="planb-grid">
        <article v-for="([kicker, title, description]) in pillarItems" :key="title" class="planb-card"><p class="planb-card-kicker">{{ kicker }}</p><h3>{{ title }}</h3><p>{{ description }}</p></article>
      </div>
      <div class="planb-action-row"><a class="planb-text-link" href="/foundation/">Learn more about the Foundation</a></div>
    </section>

    <section class="planb-panel" aria-labelledby="safeguards-title">
      <div class="planb-section-heading"><p class="planb-eyebrow">{{ safeguards.copy[0] }}</p><h2 id="safeguards-title">{{ safeguards.heading }}</h2><p>{{ safeguards.copy[1] }}</p></div>
      <div class="planb-logo-grid"><article v-for="([title, description]) in safeguardItems" :key="title" class="planb-logo-card"><h3 class="planb-logo-mark">{{ title }}</h3><div><p>{{ description }}</p></div></article></div>
      <div class="planb-action-row"><a class="planb-text-link" href="/foundation/">Learn more about the Foundation</a></div>
    </section>

    <section class="planb-panel" aria-labelledby="working-loop-title">
      <div class="planb-section-heading"><p class="planb-eyebrow">{{ workingLoop.copy[0] }}</p><h2 id="working-loop-title">{{ workingLoop.heading }}</h2></div>
      <ol class="planb-timeline" aria-label="Foundation working loop"><li v-for="([step, title, description]) in workingSteps" :key="step" class="planb-timeline__item"><span class="site-timeline-step">{{ step }}</span><div><h3>{{ title }}</h3><p>{{ description }}</p></div></li></ol>
      <div class="planb-action-row"><a class="planb-text-link" href="/participate/">Learn more about participation</a></div>
    </section>

    <section id="public-work" class="planb-panel" aria-labelledby="public-work-title">
      <div class="planb-section-heading"><p class="planb-eyebrow">{{ publicWork.copy[0] }}</p><h2 id="public-work-title">{{ publicWork.heading }}</h2><p>{{ publicWork.copy[1] }}</p></div>
      <div class="planb-publication-grid"><article v-for="item in publications" :key="item.title" class="planb-publication-card"><p class="planb-card-kicker">{{ item.kicker }}</p><h3>{{ item.title }}</h3><p>{{ item.description }}</p><dl class="planb-meta-list"><div v-for="([term, detail]) in item.meta" :key="term"><dt>{{ term }}</dt><dd>{{ detail }}</dd></div></dl><a class="planb-text-link" :href="item.link.href">{{ item.link.label }}</a></article></div>
      <div class="planb-action-row"><a class="planb-text-link" href="/publications/">Browse publications and knowledge</a></div>
    </section>

    <section id="software" class="planb-panel site-projects" aria-labelledby="software-title">
      <div class="planb-section-heading"><p class="planb-eyebrow">{{ software.copy[0] }}</p><h2 id="software-title">{{ software.heading }}</h2><p>{{ software.copy[1] }}</p></div>
      <div class="planb-software-grid site-project-grid"><article v-for="project in softwareProjects" :key="project.title" class="planb-software-card"><div class="planb-software-card__header"><div class="planb-logo-mark" aria-hidden="true">{{ project.mark }}</div><p class="planb-card-kicker">{{ project.kicker }}</p></div><h3>{{ project.title }}</h3><dl class="planb-meta-list"><div v-for="([term, detail]) in project.meta" :key="term"><dt>{{ term }}</dt><dd>{{ detail }}</dd></div></dl><div class="planb-action-row"><a v-for="(link, index) in project.links" :key="link.href" :class="index === 0 ? 'planb-button-link' : 'planb-text-link'" :href="link.href">{{ link.label }}</a></div></article></div>
      <div class="planb-action-row"><a class="planb-text-link" href="/projects/">Browse all projects</a></div>
    </section>

    <section class="planb-panel site-callout" aria-labelledby="contribute-title">
      <div class="planb-section-heading"><p class="planb-eyebrow">{{ contribute.copy[0] }}</p><h2 id="contribute-title">{{ contribute.heading }}</h2><p>{{ contribute.copy[1] }}</p></div>
      <div class="planb-action-row"><a class="planb-button-link" :href="links[16].href">{{ links[16].label }}</a><a class="planb-text-link" href="/participate/">Learn more about participation</a></div>
    </section>
  </main>

  <footer class="planb-footer" role="contentinfo" aria-label="Footer">
    <div class="planb-footer__inner">
      <h2>{{ footer.heading }}</h2>
      <p>{{ footer.copy[0] }}</p>
      <nav class="planb-footer__nav" aria-label="Footer">
        <a v-for="link in links.slice(17)" :key="`${link.label}-${link.href}`" :href="link.href">{{ link.label }}</a>
        <a href="/branding/">Brand guide</a>
      </nav>
      <small>{{ footer.copy.at(-1) }}</small>
    </div>
  </footer>
</template>
