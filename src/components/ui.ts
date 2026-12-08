import styled, { css, keyframes } from "styled-components";
import { media } from "../styles/media";

export const appear = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

interface ButtonProps {
  $variant?: "outline" | "pill" | "accent" | "danger";
  $small?: boolean;
}

export const Button = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${({ $small }) => ($small ? "0.45rem 1rem" : "0.8rem 1.8rem")};
  border: 1px solid ${({ theme }) => theme.colors.borderHaircut};
  border-radius: ${({ $variant }) => ($variant === "pill" ? "99px" : "6px")};
  font-size: ${({ $small, theme }) => ($small ? theme.sizes.small : theme.sizes.body)};
  line-height: 1.4;
  transition:
    background 0.2s,
    color 0.2s,
    transform 0.2s;

  ${({ $variant }) =>
    $variant === "accent" &&
    css`
      background: var(--accent);
      color: white;
      border-color: var(--accent);
    `}
  ${({ $variant }) =>
    $variant === "danger" &&
    css`
      border-color: currentColor;
      color: ${({ theme }) => (theme.type === "dark" ? "#ff9fa8" : "#9c2135")};
    `}
  &:hover:not(:disabled) {
    background: ${({ $variant }) => ($variant === "danger" ? "#9c2135" : "#942374")};
    border-color: transparent;
    color: white;
  }
  &:active:not(:disabled) {
    transform: scale(0.97);
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Section = styled.section<{ $alternate?: boolean }>`
  padding: ${({ theme }) => theme.space.large} var(--gutter);
  background: ${({ $alternate, theme }) =>
    $alternate ? theme.colors.bgCard : theme.colors.bgDeep};
`;

export const Title = styled.h2`
  font: 400 ${({ theme }) => theme.sizes.title} / 1.1
    ${({ theme }) => theme.fonts.title};
  text-transform: uppercase;
  margin-bottom: ${({ theme }) => theme.space.medium};
`;

export const Row = styled.div<{ $between?: boolean; $compact?: boolean }>`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: ${({ $between }) => ($between ? "space-between" : "flex-start")};
  gap: ${({ $compact, theme }) => ($compact ? theme.space.small : theme.space.medium)};
`;

export const Grid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.medium};
  grid-template-columns: repeat(3, minmax(0, 1fr));
  ${media.tablet} {
    gap: 1rem;
  }
  ${media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Card = styled.div`
  padding: ${({ theme }) => theme.space.medium};
  background: ${({ theme }) => theme.colors.bgDeep};
  border: 1px solid var(--border);
  border-radius: 12px;
  min-width: 0;
`;

export const Field = styled.input<{ $invalid?: boolean }>`
  display: block;
  width: 100%;
  min-width: 0;
  padding: 0.7rem;
  margin-top: 0.3rem;
  font-size: 1rem;
  border: 1px solid
    ${({ $invalid, theme }) => ($invalid ? "#d54656" : theme.colors.borderHaircut)};
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.bgDeep};
  &:focus {
    border-color: var(--highlight);
  }
`;
