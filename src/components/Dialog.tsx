import { ReactNode, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { appear, Button, Row } from "./ui";

const Window = styled.dialog`
  margin: auto;
  width: min(28rem, 92vw);
  max-height: 90dvh;
  padding: ${({ theme }) => theme.space.medium};
  border: 1px solid var(--border);
  border-radius: 12px;
  color: inherit;
  background: ${({ theme }) => theme.colors.bgCard};
  animation: ${appear} 0.2s ease-out;
  &::backdrop {
    background: rgb(0 0 0 / 65%);
  }
`;

interface DialogProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

const Dialog = ({ title, onClose, children }: DialogProps) => {
  const { t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <Window
      ref={dialog}
      aria-label={title}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          onClose();
      }}
    >
      <Row $between $compact>
        <h3>{title}</h3>
        <Button $small aria-label={t("main.close")} onClick={onClose}>
          ×
        </Button>
      </Row>
      {children}
    </Window>
  );
};

export default Dialog;
