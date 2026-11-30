<template>
  <div
    v-cloak
    class="popup"
    v-bind:class="`theme-${theme}`"
    v-on:keydown.esc="closeLayer"
  >
    <div class="main-panel" v-bind:inert="activeLayer !== 'main' ? '' : null">
      <MainHeader v-bind:is-nova="theme === 'nova'" />
      <MainBody
        v-bind:is-nova="theme === 'nova'"
        v-bind:class="{
          timeout: style.timeout && !style.isEditing,
          edit: style.isEditing,
        }"
      />
    </div>

    <MenuPage
      id="menu"
      v-show="style.slidein || style.slideout"
      v-bind:inert="activeLayer !== 'menu' ? '' : null"
      v-bind:class="{ slidein: style.slidein, slideout: style.slideout }"
    />

    <PageHandler
      v-show="style.fadein || style.fadeout || style.show"
      v-bind:inert="activeLayer !== 'info' ? '' : null"
      v-bind:class="{
        fadein: style.fadein,
        fadeout: style.fadeout,
        show: style.show,
      }"
    />

    <NotificationHandler />

    <div
      id="notification"
      role="status"
      v-bind:class="{
        fadein: style.notificationFadein,
        fadeout: style.notificationFadeout,
      }"
    >
      {{ notification }}
    </div>

    <button
      type="button"
      id="qr"
      v-show="style.qrfadein || style.qrfadeout"
      v-bind:inert="activeLayer !== 'qr' ? '' : null"
      v-bind:aria-label="i18n.close"
      v-bind:class="{ qrfadein: style.qrfadein, qrfadeout: style.qrfadeout }"
      v-bind:style="{ 'background-image': qr }"
      v-on:click="hideQr()"
    ></button>

    <!-- CLIPBOARD -->
    <input type="text" id="codeClipboard" tabindex="-1" />
  </div>
</template>
<script lang="ts">
import Vue from "vue";
import { mapState } from "vuex";

import MainHeader from "./Popup/MainHeader.vue";
import MainBody from "./Popup/MainBody.vue";
import MenuPage from "./Popup/MenuPage.vue";
import PageHandler from "./Popup/PageHandler.vue";
import NotificationHandler from "./Popup/NotificationHandler.vue";

export default Vue.extend({
  data() {
    return { previousFocus: {} as Record<string, HTMLElement> };
  },
  computed: {
    ...mapState("style", ["style"]),
    ...mapState("menu", ["theme"]),
    ...mapState("qr", ["qr"]),
    ...mapState("notification", ["notification"]),
    activeLayer(): string {
      const {
        confirmMessage,
        message,
        messageIdle,
      } = this.$store.state.notification;
      const { qrfadein, fadein, show, slidein } = this.$store.state.style.style;
      if (confirmMessage || (message.length && messageIdle)) return "alert";
      if (qrfadein) return "qr";
      if (fadein || show) return "info";
      if (slidein) return "menu";
      return "main";
    },
  },
  mounted() {
    this.updateThemeClass(this.$store.state.menu.theme);
  },
  watch: {
    theme: "updateThemeClass",
    activeLayer(layer: string, previous: string) {
      const active = document.activeElement;
      if (active instanceof HTMLElement && active !== document.body) {
        this.previousFocus[previous] = active;
      }
      this.$nextTick(() => {
        const lastFocus = this.previousFocus[layer];
        if (
          lastFocus?.getClientRects().length &&
          !lastFocus.closest("[inert]")
        ) {
          lastFocus.focus();
          return;
        }
        const targets: Record<string, string> = {
          main: "#i-plus, .entry-copy[tabindex='0']",
          menu: "#i-close",
          info: "#infoClose, #infoContent input[type='password']",
          qr: "#qr",
          alert: ".message-box:not([style*='display: none']) .dismiss-message",
        };
        Array.from(this.$el.querySelectorAll<HTMLElement>(targets[layer]))
          .find((target) => target.getClientRects().length)
          ?.focus();
      });
    },
  },
  methods: {
    updateThemeClass(theme: string) {
      document.documentElement.classList.toggle("nova-popup", theme === "nova");
    },
    closeLayer(event: KeyboardEvent) {
      if (this.activeLayer === "qr") this.hideQr();
      else if (this.activeLayer === "alert") {
        if (this.$store.state.notification.confirmMessage)
          window.dispatchEvent(new CustomEvent("confirm", { detail: false }));
        else this.$store.commit("notification/closeAlert");
      } else if (this.activeLayer === "info") {
        const page = this.$store.state.currentView.info;
        if (page === "EnterPasswordPage" || page === "LoadingPage") return;
        this.$store.commit("style/hideInfo");
      } else if (this.activeLayer === "menu")
        this.$store.commit("style/hideMenu");
      else return;
      event.preventDefault();
      event.stopPropagation();
    },
    hideQr() {
      this.$store.commit("style/hideQr");
    },
  },
  components: {
    MainHeader,
    MainBody,
    MenuPage,
    PageHandler,
    NotificationHandler,
  },
});
</script>
