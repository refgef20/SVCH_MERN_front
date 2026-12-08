export const baseTheme = {
  colors: {
    accent: "#71165b",
    accentShadow: "rgba(113, 22, 92, 0.3)",
    brandOzon: "#1b1bf8",
    brandWbStart: "#cb11ab",
    brandWbEnd: "#5f2a87",
  },
  sizes: {
    title: "clamp(2rem, 4vw, 3.25rem)",
    body: "clamp(1rem, 1.2vw, 1.125rem)",
    small: "0.9rem",
  },
  space: {
    small: "0.75rem",
    medium: "clamp(1rem, 2vw, 2rem)",
    large: "clamp(2.5rem, 5vw, 5rem)",
    gutter: "clamp(1rem, 5vw, 5.5rem)",
  },
  fonts: {
    body: '"Circe", sans-serif',
    title: '"Vera Humana", sans-serif',
  },
};

/** @type {import("styled-components").DefaultTheme} */
export const darkTheme = {
  ...baseTheme,
  type: "dark",
  colors: {
    ...baseTheme.colors,
    muted: "#c0b8bf",
    highlight: "#e197cd",
    bgDeep: "#010101",
    bgCard: "#111111",
    bgBlack: "#000000",
    textPrimary: "#ffffff",
    borderHaircut: "#727272",
    borderTranslucent: "rgba(255, 255, 255, 0.08)",
    borderMap: "rgba(255, 255, 255, 0.1)",
  },
};

/** @type {import("styled-components").DefaultTheme} */
export const lightTheme = {
  ...baseTheme,
  type: "light",
  colors: {
    ...baseTheme.colors,
    muted: "#58505a",
    highlight: "#71165b",
    bgDeep: "#f5f5f7",
    bgCard: "#ffffff",
    bgBlack: "#e5e5ea",
    textPrimary: "#111111",
    borderHaircut: "#8e8e93",
    borderTranslucent: "rgba(0, 0, 0, 0.08)",
    borderMap: "rgba(0, 0, 0, 0.12)",
  },
};
