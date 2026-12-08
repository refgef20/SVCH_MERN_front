import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import axios from "axios";
import { Master } from "./IMaster";
import { Section, Title, Button, Row, Grid } from "../ui";
import Dialog from "../Dialog";
import back from "../../assets/images/left.svg";
import next from "../../assets/images/right.svg";

const MasterCard = styled.button`
  min-width: 0;
  text-align: left;
  align-self: start;
  img {
    aspect-ratio: 4/5;
    width: 100%;
    object-fit: cover;
    object-position: center 25%;
    border-radius: 10px;
    transition: opacity 0.2s;
  }
  &:hover img {
    opacity: 0.85;
  }
  strong {
    display: block;
    font-size: 1.35rem;
    margin-top: 1rem;
  }
  span {
    display: block;
    color: var(--muted);
  }
  span:last-child {
    color: var(--highlight);
  }
`;

const Details = styled.div`
  display: grid;
  gap: 0.75rem;
  margin-top: 1rem;
  img {
    width: 100%;
    max-height: 38vh;
    object-fit: cover;
    object-position: center 25%;
  }
`;

const Arrows = styled(Row)`
  margin-bottom: ${({ theme }) => theme.space.medium};
  button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  button:hover:not(:disabled) {
    transform: scale(1.08);
  }
`;

const Masters = () => {
  const { t, i18n } = useTranslation();
  const [masters, setMaster] = useState<Master[]>([]);
  const [selMaster, setSelmaster] = useState<Master>();
  const limit = 3;
  const [mastersGet, setMast] = useState<Master[]>([]);
  const [page, setPage] = useState(1);
  const [unavailable, setUnavailable] = useState(false);
  const totalPages = Math.ceil(masters.length / limit) || 1;

  useEffect(() => {
    let active = true;
    async function fetchMasters() {
      try {
        const [items, all] = await Promise.all([
          axios.get(
            `http://localhost:5001/api/master?page=${page}&limit=${limit}`,
          ),
          axios.get("http://localhost:5001/api/master"),
        ]);
        if (active) {
          setMast(items.data);
          setMaster(all.data);
          setUnavailable(false);
        }
      } catch {
        if (active) setUnavailable(true);
      }
    }
    fetchMasters();
    return () => {
      active = false;
    };
  }, [page]);

  return (
    <Section id="master">
      <Row $between $compact>
        <Title>{t("main.masters_title")}</Title>
        <Arrows $compact>
          <button
            disabled={totalPages === 1}
            onClick={() => setPage(page === 1 ? totalPages : page - 1)}
          >
            <img src={back} alt={t("catalog.prev_btn")} />
          </button>
          <button
            disabled={totalPages === 1}
            onClick={() => setPage(page === totalPages ? 1 : page + 1)}
          >
            <img src={next} alt={t("catalog.next_btn")} />
          </button>
        </Arrows>
      </Row>
      {unavailable && <p role="status">{t("main.unavailable")}</p>}
      <Grid id="masters-container">
        {mastersGet.map((master) => (
          <MasterCard key={master._id} onClick={() => setSelmaster(master)}>
            <img src={master.photo} alt="" />
            <strong>{master.name}</strong>
            <span>{master.specialization}</span>
            <span>
              {i18n.language === "ru" ? "Опыт работы" : "Experience"}:{" "}
              {master.expirience}
            </span>
            <span>{master.phone}</span>
          </MasterCard>
        ))}
      </Grid>
      {selMaster && (
        <Dialog title={selMaster.name} onClose={() => setSelmaster(undefined)}>
          <Details>
            <img src={selMaster.photo} alt={selMaster.name} />
            <Row $between>
              <strong>{selMaster.specialization}</strong>★ {selMaster.rating}
            </Row>
            <p>{selMaster.description}</p>
            <Button
              as="a"
              $variant="accent"
              href="#favor"
              onClick={() => setSelmaster(undefined)}
            >
              {t("main.write_btn")}
            </Button>
          </Details>
        </Dialog>
      )}
    </Section>
  );
};

export default Masters;
