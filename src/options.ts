import Vue from "vue";
import { isFirefox } from "./browser";
import OptionsView from "./components/Options.vue";
import { loadI18nMessages } from "./store/i18n";

async function init() {
  document.documentElement.classList.toggle("firefox-nova", isFirefox);
  document.documentElement.lang = chrome.i18n.getUILanguage();

  // i18n
  Vue.prototype.i18n = await loadI18nMessages();

  if (isFirefox) {
    document.title = Vue.prototype.i18n.settings;
  }

  new Vue({
    render: (h) => h(OptionsView),
  }).$mount("#options");
}

init();
