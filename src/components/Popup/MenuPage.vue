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
        <IconArrowLeft />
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
            <span><component v-bind:is="item.icon" /></span>{{ item.label }}
          </a>
          <button
            v-else
            v-bind:key="item.label"
            type="button"
            class="menu-item"
            v-on:click="item.action()"
          >
            <span><component v-bind:is="item.icon" /></span>{{ item.label }}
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

import IconArrowLeft from "../../../svg/arrow-left.svg";
import IconInfo from "../../../svg/info.svg";
import IconExchange from "../../../svg/exchange.svg";
import IconLock from "../../../svg/lock.svg";
import IconSync from "../../../svg/sync.svg";
import IconWrench from "../../../svg/wrench.svg";
import IconAdvisor from "../../../svg/lightbulb.svg";
import IconComments from "../../../svg/comments.svg";
import IconGlobe from "../../../svg/globe.svg";
import IconCode from "../../../svg/code.svg";
import IconClipboardCheck from "../../../svg/clipboard-check.svg";
import { isSafari } from "../../browser";
import { UserSettings } from "../../models/settings";

interface MenuItem {
  label: string;
  icon: string;
  href?: string;
  action?: () => void;
}

export default Vue.extend({
  components: {
    IconArrowLeft,
    IconInfo,
    IconExchange,
    IconLock,
    IconSync,
    IconWrench,
    IconAdvisor,
    IconComments,
    IconGlobe,
    IconCode,
    IconClipboardCheck,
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
            icon: "IconAdvisor",
            action: () => this.showInfo("AdvisorPage"),
          },
          {
            label: this.i18n.permissions,
            icon: "IconClipboardCheck",
            href: "permissions.html",
          },
        ],
        [
          {
            label: this.i18n.backup,
            icon: "IconExchange",
            action: () => this.showInfo("BackupPage"),
          },
          {
            label: this.i18n.security,
            icon: "IconLock",
            action: () => this.showInfo("SetPasswordPage"),
          },
          ...(!isSafari
            ? [
                {
                  label: this.i18n.sync_clock,
                  icon: "IconSync",
                  action: this.syncClock,
                },
              ]
            : []),
          {
            label: this.i18n.resize_popup_page,
            icon: "IconWrench",
            action: () => this.showInfo("PreferencesPage"),
          },
        ],
        [
          {
            label: this.i18n.feedback,
            icon: "IconComments",
            action: this.openHelp,
          },
          {
            label: this.i18n.translate,
            icon: "IconGlobe",
            href: "https://otp.ee/translate",
          },
          {
            label: this.i18n.source,
            icon: "IconCode",
            href: "https://otp.ee/sourcecode",
          },
          { label: this.i18n.about, icon: "IconInfo", href: "licenses.html" },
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
