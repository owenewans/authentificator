<template>
  <main id="options">
    <h1 class="options-heading">{{ i18n.settings }}</h1>
    <section class="options-card" aria-labelledby="delete-heading">
      <h2 id="delete-heading">{{ i18n.delete_all }}</h2>
      <p>{{ i18n.delete_all_warning }}</p>
      <div class="delete-confirm">
        <input
          type="checkbox"
          id="checkbox"
          ref="confirm"
          v-model="deleteConfirm"
        />
        <label for="checkbox">{{ i18n.confirm_delete_all }}</label>
      </div>
      <button
        type="button"
        ref="deleteButton"
        v-on:click="deleteEverything()"
        v-bind:disabled="!deleteConfirm"
      >
        {{ i18n.delete_all }}
      </button>
      <p
        class="delete-status"
        role="status"
        v-text="deleteComplete ? i18n.updateSuccess : ''"
      ></p>
    </section>
  </main>
</template>
<script lang="ts">
import Vue from "vue";
import { isFirefox } from "../browser";

export default Vue.extend({
  data: function () {
    return {
      deleteConfirm: false,
      deleteComplete: false,
    };
  },
  methods: {
    async deleteEverything() {
      await chrome.storage.sync.clear();
      await chrome.storage.local.clear();
      localStorage.clear();
      chrome.runtime.sendMessage({ action: "lock" });
      if (isFirefox && document.activeElement === this.$refs.deleteButton) {
        (this.$refs.confirm as HTMLInputElement).focus();
      }
      this.deleteConfirm = false;
      this.deleteComplete = true;
    },
  },
});
</script>
