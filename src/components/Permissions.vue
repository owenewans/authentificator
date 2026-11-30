<template>
  <main id="permissions" class="theme-normal">
    <h1>{{ i18n.permissions }}</h1>
    <div class="permission-toggle">
      <input
        type="checkbox"
        id="showRequiredPermission"
        ref="permissionToggle"
        v-model="showAllPermissions"
      />
      <label for="showRequiredPermission">{{
        i18n.permission_show_required_permissions
      }}</label>
    </div>
    <div
      v-for="permission in permissions"
      :key="permission.id"
      class="permission-card"
    >
      <h2>{{ permission.id }}</h2>
      <p>{{ permission.description }}</p>
      <p v-if="!permission.revocable">{{ i18n.permission_required }}</p>
      <button
        v-if="permission.revocable"
        type="button"
        :data-permission="permission.id"
        :aria-label="`${i18n.permission_revoke}: ${permission.id}`"
        v-on:click="revoke(permission.id)"
      >
        {{ i18n.permission_revoke }}
      </button>
    </div>
  </main>
</template>
<script lang="ts">
import Vue from "vue";
import { isFirefox } from "../browser";
import { Permission } from "../models/permission";

export default Vue.extend({
  computed: {
    permissions: function () {
      return this.$store.state.permissions.permissions.filter(
        (permission: Permission) => {
          return this.showAllPermissions || permission.revocable;
        }
      );
    },
  },
  data: function () {
    return {
      showAllPermissions: false,
    };
  },
  watch: {
    permissions(permissions: Permission[]) {
      const button = document.activeElement;
      if (
        isFirefox &&
        button instanceof HTMLButtonElement &&
        this.$el.contains(button) &&
        !permissions.some(({ id }) => id === button.dataset.permission)
      ) {
        (this.$refs.permissionToggle as HTMLInputElement).focus();
      }
    },
  },
  methods: {
    revoke(permissionId: string) {
      this.$store.commit("permissions/revokePermission", permissionId);
    },
  },
});
</script>
