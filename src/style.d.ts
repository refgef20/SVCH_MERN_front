import "styled-components";
import { ITheme } from "interfaces/styled";
import { ThemeEnum } from "./styles/theme";

declare module "styled-components" {
  export interface DefaultTheme extends ITheme {
    type: ThemeEnum;
  }
}
