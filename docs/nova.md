# Authenticator Nova

Nova is the default popup theme in this Firefox build. The popup follows Firefox's Light and Dark themes and reads the active theme's popup colors when provided. It uses Firefox icons and respects reduced-motion and contrast preferences. The other popup themes remain available in Settings > Preferences > Theme.

## install in Firefox

```sh
npm ci
npm run firefox
```

Open `about:debugging#/runtime/this-firefox`, select **Load Temporary Add-on**, and open `firefox/manifest.json`. Firefox unloads the unsigned extension when it restarts. To install it permanently, use a build signed by Mozilla.

Nova has its own Firefox add-on ID and storage. To move accounts from the upstream add-on, export a backup there and import it in Nova under Settings > Backup. Keep your original add-on until you have verified the imported accounts.

The local build does not include OAuth credentials for Google Drive, Dropbox, or OneDrive. Local backup and import do not need them.

## design references

- [Acorn desktop design system](https://acorn.firefox.com/latest/desktop/desktop-overview-Bk9yD5aM)
- [Firefox Nova tokens](https://github.com/mozilla-firefox/firefox/blob/3b7c0ccfd3457e288f7809b2e4f9c0e199c82e0a/toolkit/themes/shared/design-system/dist/tokens-shared.css)
- [Firefox panel styles](https://github.com/mozilla-firefox/firefox/blob/3b7c0ccfd3457e288f7809b2e4f9c0e199c82e0a/browser/themes/shared/customizableui/panelUI-shared.css)
- [Firefox icon sources and license](../svg/nova/README.md)
