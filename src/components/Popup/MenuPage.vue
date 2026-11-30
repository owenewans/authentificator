<template>
  <div>
    <div class="header subview-header">
      <button
        type="button"
        class="icon"
        id="i-close"
        v-bind:title="i18n.back"
        v-bind:aria-label="i18n.back"
        v-on:click="hideMenu()"
      >
        <PopupIcon name="back" />
      </button>
      <h2 class="panel-title">{{ i18n.settings }}</h2>
    </div>
    <div id="menuBody">
      <div class="menuList" v-for="(group, index) in groups" v-bind:key="index">
        <template v-for="item in group">
          <a
            v-if="item.href"
            v-bind:key="item.label"
            class="menu-item"
            v-bind:href="item.href"
            target="_blank"
            rel="noopener"
          >
            <span><PopupIcon v-bind:name="item.icon" /></span>{{ item.label }}
          </a>
          <button
            v-else
            v-bind:key="item.label"
            type="button"
            class="menu-item"
            v-on:click="item.action()"
          >
            <span><PopupIcon v-bind:name="item.icon" /></span>{{ item.label }}
          </button>
        </template>
      </div>
      <div id="version">{{ version }}</div>
    </div>
  </div>
</template>
<script lang="ts">
import Vue from "vue";
import { syncTimeWithGoogle } from "../../syncTime";

import PopupIcon, { PopupIconName } from "./PopupIcon.vue";
import { isSafari } from "../../browser";
import { UserSettings } from "../../models/settings";

interface MenuItem {
  label: string;
  icon: PopupIconName;
  href?: string;
  action?: () => void;
}

export default Vue.extend({
  components: {
    PopupIcon,
  },
  computed: {
    version: function () {
      return this.$store.state.menu.version;
    },
    groups(): MenuItem[][] {
      return [
        [
          {
            label: this.i18n.advisor,
            icon: "advisor",
            action: () => this.showInfo("AdvisorPage"),
          },
          {
            label: this.i18n.permissions,
            icon: "permissions",
            href: "permissions.html",
          },
        ],
        [
          {
            label: this.i18n.backup,
            icon: "backup",
            action: () => this.showInfo("BackupPage"),
          },
          {
            label: this.i18n.security,
            icon: "lock",
            action: () => this.showInfo("SetPasswordPage"),
          },
          ...(!isSafari
            ? [
                {
                  label: this.i18n.sync_clock,
                  icon: "sync" as const,
                  action: this.syncClock,
                },
              ]
            : []),
          {
            label: this.i18n.resize_popup_page,
            icon: "preferences",
            action: () => this.showInfo("PreferencesPage"),
          },
        ],
        [
          {
            label: this.i18n.feedback,
            icon: "feedback",
            action: this.openHelp,
          },
          {
            label: this.i18n.translate,
            icon: "translate",
            href: "https://otp.ee/translate",
          },
          {
            label: this.i18n.source,
            icon: "source",
            href: "https://otp.ee/sourcecode",
          },
          { label: this.i18n.about, icon: "info", href: "licenses.html" },
        ],
      ];
    },
  },
  methods: {
    hideMenu() {
      this.$store.commit("style/hideMenu");
    },
    openHelp() {
      let url = "https://otp.ee/chromeissues";

      if (navigator.userAgent.indexOf("Firefox") !== -1) {
        url = "https://otp.ee/firefoxissues";
      } else if (navigator.userAgent.indexOf("Edg") !== -1) {
        url = "https://otp.ee/edgeissues";
      }

      const feedbackURL = this.$store.state.menu.feedbackURL;
      if (typeof feedbackURL === "string" && feedbackURL) {
        url = feedbackURL;
      }

      chrome.tabs.create({ url });
    },
    showInfo(tab: string) {
      if (this.$store.getters["accounts/currentlyEncrypted"]) {
        if (tab === "SetPasswordPage") {
          this.$store.commit("notification/alert", this.i18n.phrase_incorrect);
          return;
        }
      }
      this.$store.commit("style/showInfo");
      this.$store.commit("currentView/changeView", tab);
      return;
    },
    syncClock() {
      chrome.permissions.request(
        { origins: ["https://www.google.com/"] },
        async (granted) => {
          if (granted) {
            await UserSettings.updateItems();
            const message = await syncTimeWithGoogle();
            this.$store.commit("notification/alert", this.i18n[message]);
          }
          return;
        }
      );
      return;
    },
  },
});
</script>
