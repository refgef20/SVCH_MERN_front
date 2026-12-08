import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { media } from "../../styles/media";

const Address = styled.p`
  position: absolute;
  bottom: 2rem;
  max-width: 38%;
  font-size: ${({ theme }) => theme.sizes.small};
  color: var(--muted);
  ${media.mobile} {
    position: static;
    max-width: 100%;
    margin-top: 2rem;
  }
`;

const ContInfo = () => {
  const { t } = useTranslation();
  return <Address>{t("header.address")}</Address>;
};

export default ContInfo;
