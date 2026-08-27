<script setup>
import { onMounted, watch } from "vue";
import { useData } from "vitepress";
import DefaultTheme from "vitepress/theme";
import HomePage from "./components/HomePage.vue";

const { frontmatter, isDark } = useData();

onMounted(() => {
  watch(
    isDark,
    (dark) => {
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#111827" : "#ffffff");
    },
    { immediate: true },
  );
});
</script>

<template>
  <HomePage v-if="frontmatter['planb-home']" />
  <DefaultTheme.Layout v-else>
    <template #not-found>
      <main class="planb-not-found" aria-labelledby="not-found-title">
        <p class="planb-eyebrow">404</p>
        <h1 id="not-found-title">Page not found</h1>
        <p>The page may have moved. Use the site navigation or return to the Foundation homepage.</p>
        <a class="planb-button-link" href="/">Return home</a>
      </main>
    </template>
  </DefaultTheme.Layout>
</template>
