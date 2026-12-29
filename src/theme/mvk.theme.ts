import { defineTheme } from "@astryxdesign/core/theme";

/**
 * The MVK look on top of Astryx, Meta's open-source design system.
 * These are the light sections. The dark ones override the same names in `.night` (globals.css):
 * plain values, because light-dark() is missing on phones from before 2024.
 * After a change run `npm run theme`, which rewrites the built mvk.* files next to this one.
 */
export const mvkTheme = defineTheme({
  name: "mvk",
  tokens: {
    "--font-family-body": "var(--font-sans), var(--font-sans-ta), sans-serif",
    "--font-family-heading": "var(--font-display), var(--font-display-ta), serif",
    "--text-body-size": "1rem",
    "--text-label-size": "1rem",
    "--text-supporting-size": "0.875rem",

    "--color-accent": "#1c1815",
    "--color-accent-muted": "#1c181514",
    "--color-on-accent": "#ffffff",
    "--color-neutral": "#1c18150f",
    "--color-background-body": "#faf8f4",
    "--color-background-surface": "#ffffff",
    "--color-background-card": "#ffffff",
    "--color-background-popover": "#ffffff",
    "--color-background-muted": "#f1ece2",
    "--color-text-primary": "#1c1815",
    "--color-text-secondary": "#5e554b",
    "--color-text-accent": "#1c1815",
    "--color-icon-primary": "#1c1815",
    "--color-icon-secondary": "#5e554b",
    "--color-border": "#1c18151f",
    "--color-border-emphasized": "#1c181559",
    "--color-border-control": "#1c181580",

    "--color-overlay": "#0a0906b3",
    "--color-overlay-hover": "#1c18150f",
    "--color-overlay-pressed": "#1c18151f",
    "--color-border-error": "#b42318",
    "--color-icon-error": "#b42318",
    "--color-text-error": "#b42318",

    // Finger-sized controls everywhere.
    "--size-element-sm": "44px",
    "--size-element-md": "48px",
    "--size-element-lg": "56px",

    "--radius-inner": "4px",
    "--radius-element": "6px",
    "--radius-container": "8px",

    "--focus-outline-color": "#b6924f",
    "--focus-outline-width": "2px",
    "--focus-outline-offset": "3px",
  },
  components: {
    // A plain red line under the field, not a pink box.
    "field-status": { "type:error": { backgroundColor: "transparent", color: "#b42318", paddingInline: "0px" } },
    "selector-option": { base: { minHeight: "44px" } },
    button: {
      // Gold is the one main step of a screen. Everything else stays quiet.
      "variant:primary": {
        backgroundColor: "#c9a15e",
        color: "#0a0906",
        ":hover": { backgroundColor: "#d9b876" },
      },
      "variant:secondary": {
        backgroundColor: "transparent",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "var(--color-border-emphasized)",
        ":hover": { backgroundColor: "var(--color-neutral)" },
      },
    },
  },
});
