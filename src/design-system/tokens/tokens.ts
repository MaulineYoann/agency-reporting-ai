export const colorTokens = [
  { name: "Fond", value: "#f6f3ec", cssVariable: "--color-canvas" },
  { name: "Surface", value: "#ffffff", cssVariable: "--color-surface" },
  { name: "Encre", value: "#172033", cssVariable: "--color-ink" },
  { name: "Texte secondaire", value: "#5d687c", cssVariable: "--color-muted" },
  { name: "Accent", value: "#0f766e", cssVariable: "--color-accent" },
  { name: "Accent doux", value: "#d9f0eb", cssVariable: "--color-accent-soft" },
  { name: "Attention", value: "#b45309", cssVariable: "--color-warning" },
  { name: "Danger", value: "#b42318", cssVariable: "--color-danger" },
  { name: "Succès", value: "#027a48", cssVariable: "--color-success" },
] as const;

export const radiusTokens = [
  { name: "Petit", value: "0.625rem" },
  { name: "Moyen", value: "1rem" },
  { name: "Grand", value: "1.5rem" },
  { name: "Pilule", value: "999px" },
] as const;

export const spacingTokens = [4, 8, 12, 16, 24, 32, 48] as const;
