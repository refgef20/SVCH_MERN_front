export interface ITheme {
  sizes: { title: string; body: string; small: string };
  space: { small: string; medium: string; large: string; gutter: string };
  colors: {
    muted: string;
    highlight: string;
    accent: string;
    accentShadow: string;
    brandOzon: string;
    brandWbStart: string;
    brandWbEnd: string;
    bgDeep: string;
    bgCard: string;
    bgBlack: string;
    textPrimary: string;
    borderHaircut: string;
    borderTranslucent: string;
    borderMap: string;
  };
  fonts: {
    body: string;
    title: string;
  };
}
