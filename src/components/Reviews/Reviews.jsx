import { useTranslation } from "react-i18next";
import { Section, Title, Grid } from "../ui";
import review1 from "../../assets/images/review1.jpg";
import review2 from "../../assets/images/review2.jpg";
import review3 from "../../assets/images/review3.jpg";

const Reviews = () => {
  const { t } = useTranslation();
  return (
    <Section id="reviews" $alternate>
      <Title>{t("main.clients_feedback")}</Title>
      <Grid>
        {[review1, review2, review3].map((photo, index) => (
          <img
            key={photo}
            src={photo}
            alt={`${t("header.reviews")} ${index + 1}`}
            loading="lazy"
          />
        ))}
      </Grid>
    </Section>
  );
};

export default Reviews;
