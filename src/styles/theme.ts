import { DefaultTheme } from "styled-components";
import { ITheme } from "../interfaces/style";

export enum ThemeEnum {
  light = "light",
  dark = "dark",
}

export const baseTheme: ITheme = {
  colors: {
    accent: "#71165b",
    accentShadow: "rgba(113, 22, 92, 0.3)",
    brandOzon: "#1b1bf8",
    brandWbStart: "#cb11ab",
    brandWbEnd: "#5f2a87",
  },
  fonts: {
    body: '"Circe", sans-serif',
    title: '"Vera Humana", sans-serif',
  },
};

export const darkTheme: DefaultTheme = {
  ...baseTheme,
  type: ThemeEnum.dark,
  colors: {
    ...baseTheme.colors,
    bgDeep: "#010101",
    bgCard: "#111111",
    bgBlack: "#000000",
    textPrimary: "#ffffff",
    borderHaircut: "#727272",
    borderTranslucent: "rgba(255, 255, 255, 0.08)",
    borderMap: "rgba(255, 255, 255, 0.1)",
  },
  //   bgDeep: "#010101",
  //   bgCard: "#111111",
  //   bgBlack: "#000000",
  //   textPrimary: "#ffffff",
  //   borderHaircut: "#727272",
  //   borderTranslucent: "rgba(255, 255, 255, 0.08)",
  //   borderMap: "rgba(255, 255, 255, 0.1)",
};
export type AppTheme = typeof darkTheme;
export const lightTheme: AppTheme = {
  ...baseTheme,
  type: ThemeEnum.light,
  colors: {
    ...baseTheme.colors,
    bgDeep: "#f5f5f7",
    bgCard: "#ffffff",
    bgBlack: "#e5e5ea",
    textPrimary: "#111111",
    borderHaircut: "#8e8e93",
    borderTranslucent: "rgba(0, 0, 0, 0.08)",
    borderMap: "rgba(0, 0, 0, 0.12)",
  },

  //   bgDeep: "#f5f5f7",
  //   bgCard: "#ffffff",
  //   bgBlack: "#e5e5ea",
  //   textPrimary: "#111111",
  //   borderHaircut: "#8e8e93",
  //   borderTranslucent: "rgba(0, 0, 0, 0.08)",
  //   borderMap: "rgba(0, 0, 0, 0.12)",
};
