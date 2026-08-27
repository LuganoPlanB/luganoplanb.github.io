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
    },
    { immediate: true },
  );
});
</script>

<template>
  <HomePage v-if="frontmatter['planb-home']" />
  <DefaultTheme.Layout v-else />
</template>
