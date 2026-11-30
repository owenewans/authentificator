<template>
  <div
    id="codes"
    v-bind:class="{
      filter: shouldFilter && filter,
      search: showSearch || (isNova && entries.length),
    }"
  >
    <!-- Filter -->
    <button
      type="button"
      class="under-header"
      id="filter"
      v-on:click="clearFilter()"
    >
      {{ i18n.show_all_entries }}
    </button>
    <!-- Search -->
    <div class="under-header" id="search">
      <svg
        class="search-icon"
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
      >
        <circle cx="7" cy="7" r="4" />
        <path d="m10 10 3.5 3.5" stroke-linecap="round" />
      </svg>
      <input
        id="searchInput"
        v-model="searchText"
        v-bind:placeholder="i18n.search"
        v-bind:aria-label="i18n.search"
        type="search"
      />
      <kbd id="searchHintBorder" v-if="searchText === ''" aria-hidden="true"
        >/</kbd
      >
    </div>
    <!-- Entries -->
    <div
      v-dragula
      drake="entryDrake"
      v-on:keydown.down="focusEntry($event, false)"
      v-on:keydown.right="focusEntry($event, false)"
      v-on:keydown.up="focusEntry($event, true)"
      v-on:keydown.left="focusEntry($event, true)"
    >
      <EntryComponent
        v-for="entry in entries"
        :key="entry.hash"
        v-show="isEditing || isEntryVisible(entry)"
        v-bind:entry="entry"
        v-bind:tabindex="entry === firstVisibleEntry ? 0 : -1"
      />
      <div class="no-entry" v-if="entries.length === 0 && initComplete">
        <IconKey />
        <p>
          {{ i18n.no_entires }}
          <a href="https://otp.ee/quickstart" target="_blank" rel="noopener">{{
            i18n.learn_more
          }}</a>
        </p>
      </div>
      <p
        class="no-entry"
        v-else-if="isNova && !isEditing && searchText && !firstVisibleEntry"
      >
        {{ i18n.no_matches }}
      </p>
    </div>
  </div>
</template>
<script lang="ts">
import Vue from "vue";
import { mapState } from "vuex";
import { OTPEntry } from "../../models/otp";
import { EntryStorage } from "../../models/storage";

import EntryComponent from "./EntryComponent.vue";

import IconKey from "../../../svg/key-solid.svg";

export default Vue.extend({
  props: { isNova: Boolean },
  data: function () {
    return {
      searchText: "",
    };
  },
  computed: {
    ...mapState("accounts", ["showSearch", "initComplete"]),
    isEditing(): boolean {
      return this.$store.state.style.style.isEditing;
    },
    filter(): boolean {
      return this.$store.state.accounts.filter;
    },
    shouldFilter(): boolean {
      return this.$store.getters["accounts/shouldFilter"];
    },
    entries(): OTPEntry[] {
      return this.$store.getters["accounts/entries"];
    },
    firstVisibleEntry(): OTPEntry | undefined {
      return this.entries.find(this.isEntryVisible);
    },
  },
  methods: {
    isMatchedEntry(entry: OTPEntry) {
      for (const hash of this.$store.getters["accounts/matchedEntries"]) {
        if (entry.hash === hash) {
          return true;
        }
      }
      return false;
    },
    isSearchedEntry(entry: OTPEntry) {
      if (this.searchText === "") {
        return true;
      }
      if (
        entry.issuer.toLowerCase().includes(this.searchText.toLowerCase()) ||
        entry.account.toLowerCase().includes(this.searchText.toLowerCase())
      ) {
        return true;
      } else {
        return false;
      }
    },
    clearFilter() {
      this.$store.dispatch("accounts/clearFilter");
    },
    isEntryVisible(entry: OTPEntry) {
      return (
        this.isSearchedEntry(entry) &&
        (entry.pinned ||
          !this.shouldFilter ||
          !this.filter ||
          this.isMatchedEntry(entry))
      );
    },
    focusEntry(event: KeyboardEvent, reverse: boolean) {
      if (
        !(event.target instanceof HTMLElement) ||
        !event.target.matches(".entry-copy")
      ) {
        return;
      }
      const entries = Array.from(
        document.querySelectorAll<HTMLButtonElement>(".entry-copy")
      ).filter((entry) => entry.offsetParent !== null);
      const position = entries.indexOf(event.target as HTMLButtonElement);
      if (position === -1) {
        return;
      }
      event.preventDefault();
      entries[
        (position + (reverse ? -1 : 1) + entries.length) % entries.length
      ].focus();
    },
  },
  created() {
    // Don't drag if !isEditing
    this.$dragula.$service.options("entryDrake", {
      moves: (_entry: Element, _source: Element, handle: Element) =>
        this.isEditing && handle.classList.contains("movehandle"),
    });

    // Update entry index if dragged
    this.$dragula.$service.eventBus.$on(
      "dropModel",
      async ({
        dragIndex,
        dropIndex,
      }: {
        dragIndex: number;
        dropIndex: number;
      }) => {
        this.$store.commit("accounts/moveCode", {
          from: dragIndex,
          to: dropIndex,
        });
        await EntryStorage.set(this.$store.state.accounts.entries);
      }
    );
  },
  components: {
    EntryComponent,
    IconKey,
  },
});
</script>
