import { createGlobalStyle } from "styled-components";
import veraHumanaFont from "../assets/fonts/verahumana95.ttf";
import circeFont from "../assets/fonts/CirceRounded-Regular.ttf";

const GlodStyles = createGlobalStyle`
:root {
  --gap-haircut: 5.25rem;
  --gap-styling: 5.94rem;
  --gap-dye: 2.06rem;
  --gap-care: 7.75rem;
  --gap-master: clamp(16.6rem, 34vw, 24.44rem);
  --gap-profi: clamp(17.25rem, 38vw, 25.17rem);
  --gap-time-work: 0.9125rem;
  --gap-contact: 0.91375rem;
  --gap-revmast: 2.575rem;
  --haircut: var(--gap-haircut);
  --styling: var(--gap-styling);
  --dye: var(--gap-dye);
  --care: var(--gap-care);
  --master: var(--gap-master);
  --profi: var(--gap-profi);
  --time-work: var(--gap-time-work);
  --contact: var(--gap-contact);
  --revmast: var(--gap-revmast);

  --color-bg-deep: #010101;
  --color-bg-card: #111111;
  --color-bg-black: #000000;
  --color-white: #ffffff;
  --color-accent: #71165b;
  --color-accent-shadow: rgba(113, 22, 92, 0.3);
  --color-border-haircut: #727272;
  --color-border-translucent: rgba(255, 255, 255, 0.08);
  --color-border-map: rgba(255, 255, 255, 0.1);

  --color-brand-ozon: #1b1bf8;
  --color-brand-wb-start: #cb11ab;
  --color-brand-wb-end: #5f2a87;
  --a11y-font-ratio: 1;
}

@font-face {
  font-family: "Vera Humana";
  src: url(${veraHumanaFont}) format("truetype");
  font-weight: normal;
  font-style: normal;
}
@font-face {
  font-family: "Circe";
  src: url(${circeFont}) format("truetype");
  font-weight: normal;
  font-style: normal;
}
* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

html,
body {
  max-width: 100%;
  overflow-x: hidden;
}

::selection {
  background-color: #00090e;
  color: palevioletred;
}
a {
  transition: color 0.6s ease-in-out;
}
a:hover {
  color: rgba(255, 0, 247, 0.572);
}
`;

export default GlodStyles;
