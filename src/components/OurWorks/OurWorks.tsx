import styled from "styled-components";
import { WorkItem } from "../../App";
import { useTranslation } from "react-i18next";
import { Grid, Section, Title } from "../ui";
import { media } from "../../styles/media";

interface Works {
  works: WorkItem[];
}

const Gallery = styled(Grid)`
  margin-top: ${({ theme }) => theme.space.medium};
  img {
    width: 100%;
    aspect-ratio: 44/47;
    object-fit: cover;
  }
  ${media.mobile} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.6rem;
  }
`;

const OurWorks = ({ works }: Works) => {
  const { t } = useTranslation();
  return (
    <Section id="works">
      <Title>{t("main.our_works")}</Title>
      <p>{t("main.instagram_more")}</p>
      <Gallery>
        {works.map((work, index) => (
          <img
            key={work.photo}
            src={work.photo}
            alt={`${t("footer.works")} ${index + 1}`}
            loading="lazy"
          />
        ))}
      </Gallery>
    </Section>
  );
};

export default OurWorks;
