import { Link } from "react-router-dom";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { Row } from "../ui";

const FooterNav = styled(Row)`
  border-top: 1px solid var(--border);
  padding-top: 1.5rem;
  small {
    color: var(--muted);
  }
  strong {
    font: 400 1.35rem ${({ theme }) => theme.fonts.title};
  }
`;

const Navigation = () => {
  const { t } = useTranslation();
  return (
    <FooterNav $between>
      <strong>annetka.hair</strong>
      <Row as="nav" $compact>
        <Link to="/#favor">{t("header.services")}</Link>
        <Link to="/#master">{t("header.masters")}</Link>
        <Link to="/#reviews">{t("header.reviews")}</Link>
        <Link to="/#works">{t("footer.works")}</Link>
      </Row>
      <small>2014–2022 · {t("footer.privacy")}</small>
    </FooterNav>
  );
};

export default Navigation;
