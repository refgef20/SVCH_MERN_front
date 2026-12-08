import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { Section, Title } from "../ui";
import { media } from "../../styles/media";
import photo from "../../assets/images/work3.jpg";
import Menu from "./Menu";
import DescFavor from "./DescFavor";

const Services = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.space.medium};
  align-items: start;
  grid-template-columns: minmax(11rem, 1fr) minmax(0, 2fr);
  img {
    display: none;
  }
  ${media.desktop} {
    grid-template-columns: 1fr 2fr 1.1fr;
    img {
      display: block;
      width: 100%;
      border-radius: 12px;
    }
  }
  ${media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Favor = ({ favors }) => {
  const { t } = useTranslation();
  return (
    <Section id="favor" $alternate>
      <Title>{t("main.services_prices_title")}</Title>
      <Services>
        <Menu favors={favors} />
        <DescFavor />
        <img src={photo} alt={t("main.our_works")} />
      </Services>
    </Section>
  );
};

export default Favor;
