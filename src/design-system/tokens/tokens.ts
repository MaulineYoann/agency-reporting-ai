export const colorTokens = [
  { name: "Fond", value: "#f7f8fc", cssVariable: "--color-canvas" },
  { name: "Surface", value: "#ffffff", cssVariable: "--color-surface" },
  { name: "Surface atténuée", value: "#eef0f7", cssVariable: "--color-surface-muted" },
  { name: "Encre", value: "#171923", cssVariable: "--color-ink" },
  { name: "Texte secondaire", value: "#5b6070", cssVariable: "--color-muted" },
  { name: "Accent indigo", value: "#5856e8", cssVariable: "--color-accent" },
  { name: "Accent fort", value: "#4341c4", cssVariable: "--color-accent-strong" },
  { name: "Accent doux", value: "#e7e7fd", cssVariable: "--color-accent-soft" },
  { name: "Ciel", value: "#0ea5e9", cssVariable: "--color-sky" },
  { name: "Attention", value: "#b45309", cssVariable: "--color-warning" },
  { name: "Danger", value: "#b42318", cssVariable: "--color-danger" },
  { name: "Succès", value: "#027a48", cssVariable: "--color-success" },
] as const;

export const radiusTokens = [
  { name: "Petit", value: "0.5rem" },
  { name: "Moyen", value: "0.75rem" },
  { name: "Grand", value: "1rem" },
  { name: "Pilule", value: "999px" },
] as const;

export const spacingTokens = [4, 8, 12, 16, 24, 32, 48] as const;
