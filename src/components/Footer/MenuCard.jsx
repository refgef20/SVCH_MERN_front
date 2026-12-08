import styled from "styled-components";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "../ui";
import { media } from "../../styles/media";

const Contacts = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.space.medium};
  margin-bottom: ${({ theme }) => theme.space.large};
  dl {
    display: grid;
    gap: 1.1rem;
    margin-bottom: 1.5rem;
  }
  dt,
  h3 {
    color: var(--muted);
    margin-bottom: 0.3rem;
    font-weight: normal;
  }
  ${media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const MapFrame = styled.iframe.attrs({
  loading: "lazy",
  allowFullScreen: true,
})`
  display: block;
  width: 100%;
  height: 16rem;
  border: 1px solid var(--border);
  border-radius: 8px;
`;

const MenuCard = () => {
  const { t } = useTranslation();
  return (
    <Contacts>
      <div>
        <dl>
          <div>
            <dt>{t("footer.address_lbl")}</dt>
            <dd>{t("header.address")}</dd>
          </div>
          {t("header.phone", "") && (
            <div>
              <dt>{t("footer.phone_lbl")}</dt>
              <dd>{t("header.phone")}</dd>
            </div>
          )}
          <div>
            <dt>{t("footer.hours_lbl")}</dt>
            <dd>{t("footer.hours_workdays")}</dd>
            <dd>{t("footer.hours_weekends")}</dd>
          </div>
          <div>
            <dt>{t("footer.socials_lbl")}</dt>
            <dd>in · vk · fc</dd>
          </div>
        </dl>
        <Button as={Link} to="/#favor" $variant="accent">
          {t("main.write_btn")}
        </Button>
      </div>
      <div>
        <h3>{t("footer.map_title")}</h3>
        <MapFrame
          title={t("footer.map_title")}
          src="https://yandex.ru/map-widget/v1/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%201812%20%D0%B3%D0%BE%D0%B4%D0%B0%2C%20%D0%B4%D0%BE%D0%BC%201&z=16"
        />
      </div>
    </Contacts>
  );
};

export default MenuCard;
