import styled from "styled-components";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { useEffect, useState } from "react";
import { Appointments } from "./IAppoints";
import { Favor } from "./IFavor";
import { Master } from "../Masters/IMaster";
import { setUserId } from "../../slices/UserSlice";
import { Button, Card, Field, Row } from "../ui";
import Dialog from "../Dialog";

const ServicePanel = styled(Card)`
  display: grid;
  justify-items: start;
  gap: 1rem;
`;

const Service = styled(Row)`
  width: 100%;
  padding: 1rem 0;
  border-bottom: 1px solid var(--border);
`;

const Price = styled.span`
  padding: 0.3rem 0.8rem;
  border-radius: 99px;
  background: ${({ theme }) => theme.colors.bgCard};
  font-weight: bold;
`;

const BookingForm = styled.form`
  display: grid;
  gap: 1rem;
  margin-top: 1rem;
  label {
    min-width: 0;
  }
`;

const ErrorText = styled.p.attrs({ role: "alert" })`
  font-size: ${({ theme }) => theme.sizes.small};
  color: ${({ theme }) => (theme.type === "dark" ? "#ffa4a8" : "#ac1630")};
`;

export interface User {
  _id: string;
  name: string;
  phone: string;
  role: string;
}

const DescFavor = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [unavailable, setUnavailable] = useState(false);
  const [services, setServices] = useState<Favor[] | null>(null);
  const [masters, setMasters] = useState<Master[]>([]);
  const [user, setUser] = useState<User>({
    _id: "",
    name: "",
    phone: "",
    role: "user",
  });
  const [users, setUsers] = useState<User[]>([]);
  const activeCat = useSelector(
    (state: RootState) => state.catalServ.activeCat,
  );
  const [activeSign, setActive] = useState(false);
  const [isLoad, setLoad] = useState(false);
  const [appoint, setAppoint] = useState<Appointments>({
    data: "",
    status: "подтверждено",
    master: "",
    servise: "",
    user: "",
  });
  const serviceCategory = services?.find(
    (service) => service._id === appoint.servise,
  )?.category;

  useEffect(() => {
    if (!activeCat) return;

    setServices(null);
    setUnavailable(false);
    let active = true;
    async function getServices() {
      const res = await axios.get("http://localhost:5001/api/service", {
        params: { category: activeCat },
      });
      if (active) setServices(res.data);
    }
    getServices().catch(() => {
      if (active) setUnavailable(true);
    });
    return () => {
      active = false;
    };
  }, [activeCat]);

  useEffect(() => {
    if (!activeSign || !activeCat) return;

    let active = true;
    async function getMasters() {
      const res = await axios.get("http://localhost:5001/api/master", {
        params: { specialization: activeCat },
      });
      if (active) setMasters(res.data);
    }
    getMasters().catch(() => {
      if (active) setUnavailable(true);
    });
    return () => {
      active = false;
    };
  }, [activeSign, activeCat]);

  useEffect(() => {
    if (!activeSign || !serviceCategory) return;

    let active = true;
    setUsers([]);
    async function getUsers() {
      const res = await axios.get("http://localhost:5001/api/user", {
        params: { name: user.name, phone: user.phone },
      });
      if (active) setUsers(res.data);
    }
    getUsers().catch(() => {
      if (active) setUnavailable(true);
    });
    return () => {
      active = false;
    };
  }, [activeSign, serviceCategory, user.name, user.phone]);

  function handleChange(name: string, value: string) {
    setAppoint((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const [errors, setErrors] = useState<{
    data?: string;
    name?: string;
    phone?: string;
    master?: string;
  }>({});

  function validateForm() {
    const newErrors: typeof errors = {};
    const today = new Date().toISOString().split("T")[0];

    if (!appoint.data) {
      newErrors.data = "Выберите дату записи";
    } else if (appoint.data < today) {
      newErrors.data = "Нельзя записаться на прошедшую дату";
    }

    if (!user.name.trim()) {
      newErrors.name = "Введите имя";
    } else if (user.name.trim().length < 2) {
      newErrors.name = "Имя должно содержать минимум 2 символа";
    }

    const cleanPhone = user.phone.replace(/[\s\-()]/g, "");
    if (!cleanPhone) {
      newErrors.phone = "Введите номер телефона";
    } else if (!/^(\+375|\+7|8)\d{9,10}$/.test(cleanPhone)) {
      newErrors.phone = "Некорректный формат номера";
    }

    if (!appoint.master) {
      newErrors.master = "Выберите мастера";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function postAppoint() {
    if (!validateForm()) return;

    if (!users[0]?._id) {
      setErrors((prev) => ({
        ...prev,
        name: "Пользователь с таким именем и телефоном не найден",
      }));
      return;
    }
    setLoad(true);
    dispatch(setUserId(users[0]?._id));

    try {
      const response = await axios.post(
        "http://localhost:5001/api/appointment",
        {
          ...appoint,
          data: appoint.data.split("-").reverse().join("."),

          user: users[0]?._id,
        },
      );

      alert(response.data);
      setActive(false);
    } catch {
      setUnavailable(true);
    } finally {
      setLoad(false);
    }
  }

  return (
    <ServicePanel>
      <h3>{activeCat || t("main.select_category")}</h3>
      {unavailable && <ErrorText>{t("main.unavailable")}</ErrorText>}
      {services?.length === 0 && <p role="status">{t("main.no_services")}</p>}
      {services?.map((service) => (
        <Service key={service._id} $between $compact>
          <p>{service.title}</p>
          <Row $compact>
            <Button
              $small
              $variant="accent"
              onClick={() => {
                setMasters([]);
                setErrors({});
                setAppoint((prev) => ({
                  ...prev,
                  servise: service._id,
                  master: "",
                }));
                setActive(true);
              }}
            >
              {t("main.sign")}
            </Button>
            <Price>{service.price}</Price>
          </Row>
        </Service>
      ))}
      <Button as="a" href="#master" $small>
        {t("main.masters_title")}
      </Button>
      {activeSign && (
        <Dialog title={t("main.sign")} onClose={() => setActive(false)}>
          <BookingForm
            onSubmit={(e) => {
              e.preventDefault();
              postAppoint();
            }}
          >
            <label>
              Выберите дату
              <Field
                type="date"
                name="data"
                value={appoint.data}
                min={new Date().toISOString().split("T")[0]}
                required
                $invalid={!!errors.data}
                onChange={(e) => {
                  handleChange("data", e.target.value);
                  setErrors((prev) => ({ ...prev, data: undefined }));
                }}
              />
              {errors.data && <ErrorText>{errors.data}</ErrorText>}
            </label>
            <label>
              Имя пользователя
              <Field
                name="name"
                value={user.name}
                required
                $invalid={!!errors.name}
                onChange={(e) => {
                  setUser({ ...user, name: e.target.value });
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
              {errors.name && <ErrorText>{errors.name}</ErrorText>}
            </label>
            <label>
              Номер пользователя
              <Field
                type="tel"
                name="phone"
                value={user.phone}
                required
                $invalid={!!errors.phone}
                onChange={(e) => {
                  setUser({ ...user, phone: e.target.value });
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
              />
              {errors.phone && <ErrorText>{errors.phone}</ErrorText>}
            </label>
            <label>
              Выберите мастера
              <Field
                as="select"
                name="master"
                required
                value={appoint.master}
                $invalid={!!errors.master}
                onChange={(e) => {
                  handleChange("master", e.target.value);
                  setErrors((prev) => ({ ...prev, master: undefined }));
                }}
              >
                <option value="" disabled>
                  -- Свободный мастер --
                </option>
                {masters.map((master) => (
                  <option key={master._id} value={master._id}>
                    {master.name} ({master.specialization})
                  </option>
                ))}
              </Field>
              {errors.master && <ErrorText>{errors.master}</ErrorText>}
            </label>
            {unavailable && <ErrorText>{t("main.unavailable")}</ErrorText>}
            <Button type="submit" $variant="accent" disabled={isLoad}>
              Подтвердить запись
            </Button>
          </BookingForm>
        </Dialog>
      )}
    </ServicePanel>
  );
};

export default DescFavor;
