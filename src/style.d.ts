import "styled-components";
import type { ITheme } from "./interfaces/style";

declare module "styled-components" {
  export interface DefaultTheme extends ITheme {
    type: "light" | "dark";
  }
}
