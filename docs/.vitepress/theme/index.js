import DefaultTheme from "vitepress/theme";
import "lugano-planb-vite-theme/theme.css";
import "./custom.css";
import "./home.css";
import Layout from "./Layout.vue";

export default {
  extends: DefaultTheme,
  Layout,
};
