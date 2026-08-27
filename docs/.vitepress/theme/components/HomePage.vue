<script setup>
import { computed } from "vue";
import { useData } from "vitepress";
import content from "../../../../test/fixtures/homepage-content.json";

const [header, hero, ...tail] = content.regions;
const footer = tail.pop();
const sections = tail;
const links = content.links;
const regionLinks = (id) => ({
  "public-work": links.slice(6, 8),
  software: links.slice(8, 16),
  contribute: links.slice(16, 17),
}[id] || []);
const learnMoreLink = (id) => ({
  mandate: { label: "Learn more about the Foundation", href: "/foundation/" },
  pillars: { label: "Learn more about the Foundation", href: "/foundation/" },
  safeguards: { label: "Learn more about the Foundation", href: "/foundation/" },
  "working-loop": { label: "Learn more about participation", href: "/participate/" },
  "public-work": { label: "Browse publications and knowledge", href: "/publications/" },
  software: { label: "Browse all projects", href: "/projects/" },
  contribute: { label: "Learn more about participation", href: "/participate/" },
}[id]);
const { isDark } = useData();
const themeTarget = computed(() => (isDark.value ? "light" : "dark"));
const switchLabel = computed(() => `Switch to ${themeTarget.value} mode`);
const toggleAppearance = () => { isDark.value = !isDark.value; };
const sectionId = (region) => ({
  safeguards: "safeguards-title",
  "working-loop": "working-loop-title",
  contribute: "contribute-title",
}[region.id] || `${region.id}-title`);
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
          <img src="/front_hero_desktop_frame.jpg" :alt="hero.image.alt" decoding="async" fetchpriority="high" />
        </figure>
      </div>
    </div>

    <section v-for="region in sections" :id="['mandate', 'pillars', 'public-work', 'software'].includes(region.id) ? region.id : undefined" :key="region.id" class="planb-panel" :aria-labelledby="sectionId(region)">
      <div class="planb-section-heading">
        <p class="planb-eyebrow">{{ region.copy[0] }}</p>
        <h2 :id="sectionId(region)">{{ region.heading }}</h2>
        <p v-if="region.copy[1]">{{ region.copy[1] }}</p>
      </div>
      <div class="planb-grid">
        <template v-for="(copy, index) in region.copy.slice(2)" :key="`${region.id}-${index}`">
          <h3 v-if="index % 2 === 0">{{ copy }}</h3>
          <p v-else>{{ copy }}</p>
        </template>
      </div>
      <div v-if="regionLinks(region.id).length || learnMoreLink(region.id)" class="planb-action-row">
        <a v-for="link in regionLinks(region.id)" :key="`${region.id}-${link.label}-${link.href}`" :class="link.label.startsWith('Explore') || link.label === 'Start with a proposal' ? 'planb-button-link' : 'planb-text-link'" :href="link.href">{{ link.label }}</a>
        <a v-if="learnMoreLink(region.id)" class="planb-text-link" :href="learnMoreLink(region.id).href">{{ learnMoreLink(region.id).label }}</a>
      </div>
    </section>
  </main>

  <footer class="planb-footer" role="contentinfo" aria-label="Footer">
    <div class="planb-footer__inner">
      <h2>{{ footer.heading }}</h2>
      <p>{{ footer.copy[0] }}</p>
      <nav class="planb-footer__nav" aria-label="Footer">
        <a v-for="link in links.slice(17)" :key="`${link.label}-${link.href}`" :href="link.href">{{ link.label }}</a>
      </nav>
      <small>{{ footer.copy.at(-1) }}</small>
    </div>
  </footer>
</template>
