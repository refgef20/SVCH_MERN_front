import { useTranslation } from "react-i18next";
import styled from "styled-components";
import { media } from "../../styles/media";
import { appear, Button } from "../ui";

const Intro = styled.div`
  animation: ${appear} 0.55s ease-out;
  h1 {
    margin: 1.5rem 0;
    font: 400 min(7.1vw, 7rem)/1 ${({ theme }) => theme.fonts.title};
    text-transform: uppercase;
  }
  p {
    max-width: min(37vw, 30rem);
    margin-bottom: 2rem;
    font-size: clamp(1rem, 1.4vw, 1.3rem);
  }
  ${media.mobile} {
    h1 {
      font-size: 10.8vw;
      margin: 1rem 0;
    }
    p {
      max-width: 32rem;
      margin-bottom: 1.25rem;
    }
  }
`;

const Signature = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  color: var(--muted);
  font-size: 0.95rem;
  &::before {
    content: "";
    width: 2rem;
    height: 1px;
    background: var(--highlight);
  }
`;

const Description = ({ tittle }) => {
  const { t } = useTranslation();
  return (
    <Intro>
      <Signature>{t("main.premium_salon")}</Signature>
      <h1>{tittle}</h1>
      <p>{t("main.annetka_mission")}</p>
      <Button as="a" href="#favor" $variant="accent">
        {t("main.write_btn")}
      </Button>
    </Intro>
  );
};

export default Description;
