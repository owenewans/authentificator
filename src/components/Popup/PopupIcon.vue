<template>
  <component v-bind:is="icon" aria-hidden="true" focusable="false" />
</template>
<script lang="ts">
import Vue, { Component, PropType } from "vue";

import NovaAdd from "../../../svg/nova/add.svg";
import NovaAdvisor from "../../../svg/nova/advisor.svg";
import NovaBack from "../../../svg/nova/back.svg";
import NovaBackup from "../../../svg/nova/backup.svg";
import NovaDelete from "../../../svg/nova/delete.svg";
import NovaDone from "../../../svg/nova/done.svg";
import NovaEdit from "../../../svg/nova/edit.svg";
import NovaFeedback from "../../../svg/nova/feedback.svg";
import NovaInfo from "../../../svg/nova/info.svg";
import NovaKey from "../../../svg/nova/key.svg";
import NovaLock from "../../../svg/nova/lock.svg";
import NovaMenu from "../../../svg/nova/menu.svg";
import NovaMove from "../../../svg/nova/move.svg";
import NovaNext from "../../../svg/nova/next.svg";
import NovaPermissions from "../../../svg/nova/permissions.svg";
import NovaPin from "../../../svg/nova/pin.svg";
import NovaPreferences from "../../../svg/nova/preferences.svg";
import NovaQr from "../../../svg/nova/qr.svg";
import NovaSearch from "../../../svg/nova/search.svg";
import NovaSource from "../../../svg/nova/source.svg";
import NovaSync from "../../../svg/nova/sync.svg";
import NovaTranslate from "../../../svg/nova/translate.svg";
import LegacyAdd from "../../../svg/plus.svg";
import LegacyAdvisor from "../../../svg/lightbulb.svg";
import LegacyBack from "../../../svg/arrow-left.svg";
import LegacyBackup from "../../../svg/exchange.svg";
import LegacyDelete from "../../../svg/minus-circle.svg";
import LegacyDone from "../../../svg/check.svg";
import LegacyEdit from "../../../svg/pencil.svg";
import LegacyFeedback from "../../../svg/comments.svg";
import LegacyInfo from "../../../svg/info.svg";
import LegacyKey from "../../../svg/key-solid.svg";
import LegacyLock from "../../../svg/lock.svg";
import LegacyMenu from "../../../svg/cog.svg";
import LegacyMove from "../../../svg/bars.svg";
import LegacyNext from "../../../svg/redo.svg";
import LegacyPermissions from "../../../svg/clipboard-check.svg";
import LegacyPin from "../../../svg/pin.svg";
import LegacyPreferences from "../../../svg/wrench.svg";
import LegacyQr from "../../../svg/qrcode.svg";
import LegacySearch from "../../../svg/search.svg";
import LegacySource from "../../../svg/code.svg";
import LegacySync from "../../../svg/sync.svg";
import LegacyTranslate from "../../../svg/globe.svg";
import LegacyScan from "../../../svg/scan.svg";

const icons = {
  add: { nova: NovaAdd, legacy: LegacyAdd },
  advisor: { nova: NovaAdvisor, legacy: LegacyAdvisor },
  back: { nova: NovaBack, legacy: LegacyBack },
  backup: { nova: NovaBackup, legacy: LegacyBackup },
  delete: { nova: NovaDelete, legacy: LegacyDelete },
  done: { nova: NovaDone, legacy: LegacyDone },
  edit: { nova: NovaEdit, legacy: LegacyEdit },
  feedback: { nova: NovaFeedback, legacy: LegacyFeedback },
  info: { nova: NovaInfo, legacy: LegacyInfo },
  key: { nova: NovaKey, legacy: LegacyKey },
  lock: { nova: NovaLock, legacy: LegacyLock },
  menu: { nova: NovaMenu, legacy: LegacyMenu },
  move: { nova: NovaMove, legacy: LegacyMove },
  next: { nova: NovaNext, legacy: LegacyNext },
  permissions: { nova: NovaPermissions, legacy: LegacyPermissions },
  pin: { nova: NovaPin, legacy: LegacyPin },
  preferences: { nova: NovaPreferences, legacy: LegacyPreferences },
  qr: { nova: NovaQr, legacy: LegacyQr },
  search: { nova: NovaSearch, legacy: LegacySearch },
  source: { nova: NovaSource, legacy: LegacySource },
  sync: { nova: NovaSync, legacy: LegacySync },
  translate: { nova: NovaTranslate, legacy: LegacyTranslate },
  scan: { nova: NovaQr, legacy: LegacyScan },
};

export type PopupIconName = keyof typeof icons;

export default Vue.extend({
  props: {
    name: { type: String as PropType<PopupIconName>, required: true },
  },
  computed: {
    icon(): Component {
      const theme = this.$store.state.menu.theme === "nova" ? "nova" : "legacy";
      return icons[this.name][theme];
    },
  },
});
</script>
