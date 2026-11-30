import { isFirefox } from "./browser";

type ThemeColor = string | number[];
interface FirefoxTheme {
  colors?: Record<string, ThemeColor>;
  properties?: { color_scheme?: string };
}
interface FirefoxThemeApi {
  getCurrent(windowId: number): Promise<FirefoxTheme>;
  onUpdated: {
    addListener(listener: (update: { windowId?: number }) => void): void;
  };
}

const variables = {
  surface: "popup",
  text: "popup_text",
  border: "popup_border",
  hover: "popup_highlight",
  active: "button_background_active",
};

function cssColor(value?: ThemeColor): string {
  const color = Array.isArray(value)
    ? `${value.length === 4 ? "rgba" : "rgb"}(${value.join(",")})`
    : value;
  return color && CSS.supports("color", color) ? color : "";
}

function isDark(color: string): boolean {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return false;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = Array.from(context.getImageData(0, 0, 1, 1).data)
    .slice(0, 3)
    .map((value) => {
      const channel = value / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : Math.pow((channel + 0.055) / 1.055, 2.4);
    });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue < 0.179;
}

function applyTheme(theme: FirefoxTheme) {
  const root = document.documentElement;
  const colors = theme.colors || {};
  const surface = cssColor(colors.popup);
  const toolbar = cssColor(colors.toolbar);
  const toolbarText = cssColor(colors.toolbar_text || colors.bookmark_text);
  let scheme = theme.properties?.color_scheme;
  if (surface) {
    scheme = isDark(surface) ? "dark" : "light";
  } else if (scheme === undefined || scheme === "auto") {
    if (toolbarText) scheme = isDark(toolbarText) ? "light" : "dark";
    else if (toolbar) scheme = isDark(toolbar) ? "dark" : "light";
  }
  root.dataset.firefoxScheme =
    scheme === "light" || scheme === "dark" ? scheme : "";
  root.classList.toggle("firefox-popup-colors", Boolean(surface));
  for (const [name, key] of Object.entries(variables)) {
    const value = surface ? cssColor(colors[key]) : "";
    root.style.setProperty(`--firefox-popup-${name}`, value);
  }
}

export async function syncFirefoxTheme() {
  if (!isFirefox) return;
  const api = (globalThis as typeof globalThis & {
    browser?: { theme?: FirefoxThemeApi };
  }).browser?.theme;
  if (!api) return;

  try {
    const { id } = await chrome.windows.getCurrent();
    if (id === undefined) return;
    let revision = 0;
    const refresh = async () => {
      const current = ++revision;
      try {
        const theme = await api.getCurrent(id);
        if (current === revision) applyTheme(theme);
      } catch {
        if (current === revision) applyTheme({});
      }
    };
    api.onUpdated.addListener(({ windowId }) => {
      if (windowId === undefined || windowId === id) void refresh();
    });
    await refresh();
  } catch {
    // use the platform color scheme when the browser window is unavailable
  }
}
