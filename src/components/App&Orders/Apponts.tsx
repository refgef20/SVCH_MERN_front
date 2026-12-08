import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AppointmentsMastFav } from "../Favor/IAppoints";
import { RootState } from "../../store";
import axios from "axios";
import styled from "styled-components";
import { Button, Card } from "../ui";
import { media } from "../../styles/media";

const AppointmentCard = styled(Card)`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr)) auto;
  gap: 1rem;
  align-items: center;
  margin-top: 1rem;
  small {
    display: block;
    color: var(--muted);
  }
  ${media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  ${media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Group = styled.div`
  margin-top: ${({ theme }) => theme.space.medium};
`;

const Appoint = () => {
  const { t } = useTranslation();
  const userId = useSelector((state: RootState) => state.infoUser._id);

  const [appoints, setApps] = useState<AppointmentsMastFav[]>([]);
  const [reload, setReload] = useState(false);
  useEffect(() => {
    async function fetchGet(userId: string) {
      try {
        const apps = await axios.get(`http://localhost:5001/api/appointment`, {
          params: { user: userId },
        });
        const res = apps.data;
        setApps(res);
      } catch (err: any) {
        if (err.response && err.response.data) {
          console.error("Ошибка бека:", err);
        } else {
          console.error("Ошибка сети:", err.message);
        }
      }
    }
    if (userId) {
      fetchGet(userId);
    }
  }, [reload, userId]);

  async function UpdStat(id: string) {
    try {
      const data = { status: "отменено" };
      const response = await axios.patch(
        `http://localhost:5001/api/appointment/${id}`,
        data,
      );
      const mess = response.data;
      const status = response.status;
      if (status !== 200) {
        alert(`Произошла некая ошибка ${mess}`);
      }
      setReload((prev) => !prev);
    } catch (error: any) {
      if (error.response && error.response.data) {
        console.error("Ошибка бека", error);
      }
    }
  }
  async function SortData() {
    try {
      const response = await axios.get(
        `http://localhost:5001/api/appointment`,
        {
          params: { user: userId, sortBy: "data", order: "desc" },
        },
      );
      if (response.status !== 200) {
        alert(`Произошла ошибка${response.data}`);
      }
      setApps(response.data);
    } catch (error: any) {
      if (error.response && error.response.data) {
        console.error("Ошибка бека", error);
      }
    }
  }
  return (
    <>
      <Button $variant="pill" disabled={!appoints.length} onClick={SortData}>
        Сортировать по дате
      </Button>
      {!userId && <p>{t("main.no_appointments")}</p>}
      {["подтверждено", "отменено"].map((status) => (
        <Group key={status}>
          <h3>
            {status === "подтверждено"
              ? "Подтверждённые услуги"
              : "Отменённые услуги"}
          </h3>
          {appoints
            .filter((appoint) => appoint.status === status)
            .map((appoint) => (
              <AppointmentCard key={appoint._id}>
                <div>
                  <small>Услуга</small>
                  <strong>{appoint.servise?.title}</strong>
                </div>
                <div>
                  <small>Мастер</small>
                  {appoint.master?.name}
                </div>
                <div>
                  <small>Дата и время</small>
                  {appoint.data}
                </div>
                <div>
                  <small>Пользователь</small>
                  {appoint.user.name}
                </div>
                {status === "подтверждено" && (
                  <Button
                    $variant="danger"
                    $small
                    onClick={() => UpdStat(appoint._id)}
                  >
                    Отменить
                  </Button>
                )}
              </AppointmentCard>
            ))}
        </Group>
      ))}
    </>
  );
};

export default Appoint;
