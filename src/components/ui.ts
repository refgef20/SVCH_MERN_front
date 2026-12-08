import styled, { css } from "styled-components";

interface ButtonProps {
  variant: string;
}

export const Button = styled.button<ButtonProps>`
  background-color: transparent;
  border: 1px solid var(--color-white);
  color: var(--color-white);
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: var(--font-family-body);
  font-weight: 500;

  &:hover:not(:disabled) {
    background-color: var(--color-accent);
    border-color: var(--color-accent);
  }
  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  ${(props) =>
    props.variant === "outline" &&
    css`
      border: 1px solid var(--color-white);
      border-radius: 6px;
    `}

  ${(props) =>
    props.variant === "pill" &&
    css`
      border: 1px solid var(--color-border-haircut);
      border-radius: 99px;
      margin-bottom: 30px;
    `}

    ${(props) =>
    props.variant === "accent" &&
    css` font-size: "0.75rem",
                   background-color: "transparent",
                  border: "1px solid #fff",
                  color: "#fff",
                  border-radius: 2,
                  padding:0.5px 1.5px 0.5px 1.5px,
                  "&:hover": { bgcolor: "#930270", borderColor: "#930270" },`}
`;
