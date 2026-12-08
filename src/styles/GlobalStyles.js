import { createGlobalStyle } from "styled-components";
import veraHumanaFont from "../assets/fonts/verahumana95.ttf";
import circeFont from "../assets/fonts/CirceRounded-Regular.ttf";

const GlobalStyles = createGlobalStyle`
  @font-face {
    font-family: "Vera Humana";
    src: url(${veraHumanaFont}) format("truetype");
    font-display: swap;
  }
  @font-face {
    font-family: "Circe";
    src: url(${circeFont}) format("truetype");
    font-display: swap;
  }

  :root {
    color-scheme: ${({ theme }) => theme.type};
    --accent: ${({ theme }) => theme.colors.accent};
    --highlight: ${({ theme }) => theme.colors.highlight};
    --border: ${({ theme }) => theme.colors.borderMap};
    --muted: ${({ theme }) => theme.colors.muted};
    --gutter: ${({ theme }) => theme.space.gutter};
  }
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    background: ${({ theme }) => theme.colors.bgDeep};
    color: ${({ theme }) => theme.colors.textPrimary};
    font: ${({ theme }) => theme.sizes.body}/1.5 ${({ theme }) => theme.fonts.body};
    overflow-wrap: anywhere;
  }
  #root { max-width: 100rem; margin: auto; }
  a { color: inherit; text-decoration: none; }
  a:hover { color: var(--highlight); }
  button, input, select { color: inherit; font: inherit; }
  button { border: none; background: transparent; cursor: pointer; }
  img { display: block; max-width: 100%; }
  :focus-visible { outline: 2px solid var(--highlight); outline-offset: 4px; }
  ::selection { background: var(--accent); color: white; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;

export default GlobalStyles;
