<template>
  <div id="info">
    <div class="subview-header info-header">
      <button
        type="button"
        class="icon"
        id="infoClose"
        v-if="info !== 'EnterPasswordPage' && info !== 'LoadingPage'"
        v-bind:title="i18n.back"
        v-bind:aria-label="i18n.back"
        v-on:click="hideInfo()"
      >
        <IconArrowLeft />
      </button>
      <h2 class="panel-title">{{ title }}</h2>
    </div>
    <component v-bind:is="info" id="infoContent"></component>
  </div>
</template>
<script lang="ts">
import Vue from "vue";

import IconArrowLeft from "../../../svg/arrow-left.svg";

import AddAccountPage from "./AddAccountPage.vue";
import AddMethodPage from "./AddMethodPage.vue";
import SetPasswordPage from "./SetPasswordPage.vue";
import EnterPasswordPage from "./EnterPasswordPage.vue";
import BackupPage from "./BackupPage.vue";
import DropboxPage from "./DropboxPage.vue";
import DrivePage from "./DrivePage.vue";
import OneDrivePage from "./OneDrivePage.vue";
import PreferencesPage from "./PreferencesPage.vue";
import AdvisorPage from "./AdvisorPage.vue";
import LoadingPage from "./LoadingPage.vue";

export default Vue.extend({
  computed: {
    info(): string {
      return this.$store.state.currentView.info;
    },
    title(): string {
      const titles: Record<string, string> = {
        AddAccountPage: this.i18n.add_secret,
        AddMethodPage: this.i18n.add_code,
        SetPasswordPage: this.i18n.security,
        EnterPasswordPage: this.i18n.phrase,
        BackupPage: this.i18n.backup,
        DropboxPage: "Dropbox",
        DrivePage: "Google Drive",
        OneDrivePage: "OneDrive",
        PreferencesPage: this.i18n.resize_popup_page,
        AdvisorPage: this.i18n.advisor,
      };
      return titles[this.info] || "";
    },
  },
  methods: {
    hideInfo() {
      this.$store.commit("style/hideInfo");
    },
  },
  components: {
    IconArrowLeft,
    AddAccountPage,
    AddMethodPage,
    SetPasswordPage,
    EnterPasswordPage,
    BackupPage,
    DropboxPage,
    DrivePage,
    OneDrivePage,
    PreferencesPage,
    AdvisorPage,
    LoadingPage,
  },
});
</script>
