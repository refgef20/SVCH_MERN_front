import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { Button, Section, Title, Row, appear } from "../components/ui";

const ErrorPage = styled(Section)`
  text-align: center;
  h1 {
    font: 400 clamp(5rem, 15vw, 10rem)/1 ${({ theme }) => theme.fonts.title};
    color: var(--highlight);
    animation: ${appear} 0.4s ease-out;
  }
  p {
    margin: 1.5rem auto;
    max-width: 30rem;
    color: var(--muted);
  }
  ${Row} {
    justify-content: center;
  }
`;

const Error = () => {
  const { t, i18n } = useTranslation();
  const ru = i18n.language === "ru";
  return (
    <ErrorPage>
      <h1>404</h1>
      <Title>{ru ? "Страница не найдена" : "Page not found"}</Title>
      <p>
        {ru
          ? "Возможно, вы ввели неверный адрес, страница была удалена или перенесена. Попробуйте вернуться назад."
          : "You may have entered an incorrect address, or the page has been deleted or moved. Try going back."}
      </p>
      <Row>
        <Button as={Link} to="/" $variant="accent">
          {ru ? "На главную" : "Home"}
        </Button>
        <Button as={Link} to="/#favor">
          {t("header.services")}
        </Button>
      </Row>
    </ErrorPage>
  );
};

export default Error;
