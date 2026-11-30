# Firefox popup icons

These SVGs come from the Linux Firefox 161.0 release (build `20261118180411`,
[Mozilla source revision `b00bde68873a`](https://hg.mozilla.org/releases/mozilla-release/rev/b00bde68873aedb80bea5c3ff8eba8344b50d3b4)).
They are available under the [Mozilla Public License 2.0](LICENSE).

The table lists the original Firefox chrome URLs. For files that switch on
`browser.nova.enabled`, only the Nova paths are included. Other files use the
same icon regardless of the preference. The inline SVGs use `currentColor`
instead of Firefox's chrome context paint, and CSS supplies their display size.

| Local SVG         | Firefox chrome URL                             | Artwork |
| ----------------- | ---------------------------------------------- | ------- |
| `add.svg`         | `chrome://global/skin/icons/plus.svg`          | Nova    |
| `advisor.svg`     | `chrome://global/skin/icons/lightbulb.svg`     | Nova    |
| `back.svg`        | `chrome://global/skin/icons/arrow-left.svg`    | Nova    |
| `backup.svg`      | `chrome://browser/skin/save.svg`               | Nova    |
| `delete.svg`      | `chrome://global/skin/icons/delete.svg`        | Nova    |
| `done.svg`        | `chrome://global/skin/icons/check.svg`         | Nova    |
| `edit.svg`        | `chrome://global/skin/icons/edit-outline.svg`  | Nova    |
| `feedback.svg`    | `chrome://global/skin/icons/comment-24.svg`    | Shared  |
| `info.svg`        | `chrome://global/skin/icons/info.svg`          | Nova    |
| `key.svg`         | `chrome://browser/skin/login.svg`              | Nova    |
| `lock.svg`        | `chrome://global/skin/icons/security.svg`      | Nova    |
| `menu.svg`        | `chrome://browser/skin/menu.svg`               | Nova    |
| `move.svg`        | `chrome://global/skin/icons/move-16.svg`       | Nova    |
| `next.svg`        | `chrome://global/skin/icons/reload.svg`        | Nova    |
| `permissions.svg` | `chrome://browser/skin/permissions.svg`        | Nova    |
| `pin.svg`         | `chrome://browser/skin/pin.svg`                | Nova    |
| `preferences.svg` | `chrome://global/skin/icons/settings.svg`      | Nova    |
| `qr.svg`          | `chrome://browser/content/sharing/qr-code.svg` | Shared  |
| `search.svg`      | `chrome://global/skin/icons/search-glass.svg`  | Nova    |
| `source.svg`      | `chrome://global/skin/icons/developer.svg`     | Shared  |
| `sync.svg`        | `chrome://browser/skin/sync.svg`               | Nova    |
| `translate.svg`   | `chrome://browser/skin/translations.svg`       | Shared  |

`toolbar-dark.svg` and `toolbar-light.svg` use the same Firefox login icon as
`key.svg`, with fixed foreground colors for light and dark browser toolbars.
