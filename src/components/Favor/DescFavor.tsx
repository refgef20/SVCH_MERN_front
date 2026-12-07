import "./favor.css";
import "../../index.css";
import {
  Paper,
  TextField,
  Box,
  Stack,
  Typography,
  Divider,
  Chip,
  Button,
  Link as MuiLink,
} from "@mui/material";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { useEffect, useState } from "react";
import { Appointments } from "./IAppoints";
import { Favor } from "./IFavor";
import { Master } from "../Masters/IMaster";
import { setUserId } from "../../slices/UserSlice";

export interface User {
  _id: string;
  name: string;
  phone: string;
  role: string;
}

const DescFavor = () => {
  const userId = useSelector((state: RootState) => state.infoUser._id);
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const [services, setServices] = useState<Favor[]>([]);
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
  const serviceCategory = services.find(
    (service) => service._id === appoint.servise,
  )?.category;

  useEffect(() => {
    if (!activeCat) return;

    setServices([]);
    async function getServices() {
      const res = await axios.get("http://localhost:5001/api/service", {
        params: { category: activeCat },
      });
      setServices(res.data);
    }
    getServices();
  }, [activeCat]);

  useEffect(() => {
    if (!activeSign || !activeCat) return;

    async function getMasters() {
      const res = await axios.get("http://localhost:5001/api/master", {
        params: { specialization: activeCat },
      });
      setMasters(res.data);
    }
    getMasters();
  }, [activeSign, activeCat]);

  useEffect(() => {
    if (!activeSign || !serviceCategory) return;

    async function getUsers() {
      const res = await axios.get("http://localhost:5001/api/user", {
        params: { name: user.name, phone: user.phone },
      });
      setUsers(res.data);
    }
    getUsers();
  }, [activeSign, user.name, user.phone]);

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
    console.log(users[0]?._id);
    console.log(appoint.servise);
    console.log(appoint.master);
    console.log(appoint.data);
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
    } catch (error: any) {
      if (error.response && error.response.data) {
        console.error("Ошибка бека", error);
      }
    } finally {
      setLoad(false);
    }
  }

  return (
    <Paper
      elevation={1}
      sx={{
        bgcolor: "#010101",
        color: "#fff",
        p: 4,
        borderRadius: 3,
        flex: 1,
        border: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h5"
          sx={{ textTransform: "uppercase", mb: 1, fontWeight: 600 }}
        >
          {activeCat}
        </Typography>
      </Box>
      {services?.map((service) => (
        <Stack key={service._id} spacing={2} sx={{ mb: 4 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="body1">{service.title}</Typography>
            <Box sx={{ gap: 1, alignItems: "center" }}>
              <Button
                component={MuiLink}
                variant="contained"
                sx={{
                  fontSize: "0.75rem",
                  bgcolor: "transparent",
                  border: "1px solid #fff",
                  color: "#fff",
                  borderRadius: 2,
                  px: 1.5,
                  py: 0.5,
                  "&:hover": { bgcolor: "#930270", borderColor: "#930270" },
                }}
                onClick={() => {
                  setMasters([]);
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
              <Chip
                label={service.price}
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.1)",
                  color: "#fff",
                  fontWeight: "bold",
                }}
              />
            </Box>
          </Box>
          <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)" }} />
        </Stack>
      ))}
      <Button
        component={MuiLink}
        href="#master"
        variant="contained"
        sx={{
          bgcolor: "transparent",
          border: "1px solid #fff",
          color: "#fff",
          borderRadius: 2,
          px: 3,
          py: 1,
          "&:hover": { bgcolor: "#930270", borderColor: "#930270" },
        }}
      >
        {t("main.masters_title")}
      </Button>
      {activeSign && (
        <Box
          component="dialog"
          open
          sx={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "#121212",
            color: "#fff",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: 3,
            p: 4,
            width: "100%",
            maxWidth: "400px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.8)",
            zIndex: 1300,
            "&::backdrop": {
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              backdropFilter: "blur(4px)",
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {t("main.sign") || "Запись на услугу"}
            </Typography>
            <Button
              onClick={() => setActive(false)}
              sx={{ color: "#aaa", minWidth: "auto", p: 0, fontSize: "1.2rem" }}
            >
              ✕
            </Button>
          </Box>

          <Stack
            component="form"
            spacing={2.5}
            sx={{
              "& .MuiInputBase-root": {
                bgcolor: "#1a1a1a",
                color: "#fff",
              },
              "& .MuiInputLabel-root": {
                color: "rgba(255,255,255,0.7)",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "rgba(255,255,255,0.15)",
              },
            }}
            onSubmit={(e) => {
              e.preventDefault();
              postAppoint();
            }}
          >
            <Box>
              <Typography
                variant="caption"
                sx={{ color: "rgba(255,255,255,0.7)", display: "block", mb: 1 }}
              >
                Выберете дату
              </Typography>
              <Box
                component="input"
                value={appoint.data || ""}
                name="data"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                required
                onChange={(e) => {
                  handleChange(e.target.name, e.target.value);
                  setErrors((prev) => ({ ...prev, data: undefined }));
                }}
                sx={{
                  width: "100%",
                  bgcolor: "#1a1a1a",
                  borderRadius: 2,
                  p: 1.5,
                  border: errors.data
                    ? "1px solid #ff4d4f"
                    : "1px solid rgba(255,255,255,0.15)",
                  color: "#fff",
                  outline: "none",
                  colorScheme: "dark",
                  "&:focus": { borderColor: "#930270" },
                }}
              />
              {errors.data && (
                <Typography
                  variant="caption"
                  sx={{ color: "#ff4d4f", mt: 0.5, display: "block" }}
                >
                  {errors.data}
                </Typography>
              )}
            </Box>
            <Box>
              <Typography
                variant="caption"
                sx={{ color: "rgba(255,255,255,0.7)", display: "block", mb: 1 }}
              >
                Имя пользователя
              </Typography>
              <Box
                component="input"
                value={user.name || ""}
                name="name"
                required
                onChange={(e) => {
                  const { name, value } = e.target;
                  setUser((prev) => ({ ...prev, [name]: value }));
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                sx={{
                  width: "100%",
                  bgcolor: "#1a1a1a",
                  border: errors.phone
                    ? "1px solid #ff4d4f"
                    : "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 2,
                  p: 1.5,
                  color: "#fff",
                  outline: "none",
                  colorScheme: "dark",
                  "&:focus": { borderColor: "#930270" },
                }}
              />
              {errors.name && (
                <Typography
                  variant="caption"
                  sx={{ color: "#ff4d4f", mt: 0.5, display: "block" }}
                >
                  {errors.name}
                </Typography>
              )}
            </Box>
            <Box>
              <Typography
                variant="caption"
                sx={{ color: "rgba(255,255,255,0.7)", display: "block", mb: 1 }}
              >
                Номер пользователя
              </Typography>
              <Box
                component="input"
                value={user.phone || ""}
                name="phone"
                required
                onChange={(e) => {
                  const { name, value } = e.target;
                  setUser((prev) => ({ ...prev, [name]: value }));
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                sx={{
                  width: "100%",
                  bgcolor: "#1a1a1a",
                  border: errors.phone
                    ? "1px solid #ff4d4f"
                    : "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 2,
                  p: 1.5,
                  color: "#fff",
                  outline: "none",
                  colorScheme: "dark",
                  "&:focus": { borderColor: "#930270" },
                }}
              />
              {errors.phone && (
                <Typography
                  variant="caption"
                  sx={{ color: "#ff4d4f", mt: 0.5, display: "block" }}
                >
                  {errors.phone}
                </Typography>
              )}
            </Box>
            <Box>
              <Typography
                variant="caption"
                sx={{ color: "rgba(255,255,255,0.7)", display: "block", mb: 1 }}
              >
                Выберите мастера
              </Typography>
              <Box
                component="select"
                required
                value={appoint.master}
                onChange={(e) => {
                  handleChange("master", e.target.value);
                  setErrors((prev) => ({ ...prev, master: undefined }));
                }}
                sx={{
                  width: "100%",
                  bgcolor: "#1a1a1a",
                  border: errors.master
                    ? "1px solid #ff4d4f"
                    : "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 2,
                  p: 1.5,
                  color: "#fff",
                  outline: "none",
                  cursor: "pointer",
                  "&:focus": { borderColor: "#930270" },
                  "& option": {
                    bgcolor: "#1a1a1a",
                    color: "#fff",
                  },
                }}
              >
                <option value="" disabled>
                  -- Свободный мастер --
                </option>

                {masters?.map((master) => (
                  <option key={master._id} value={master._id}>
                    {master.name} ({master.specialization})
                  </option>
                ))}
              </Box>
              {errors.master && (
                <Typography
                  variant="caption"
                  sx={{ color: "#ff4d4f", mt: 0.5, display: "block" }}
                >
                  {errors.master}
                </Typography>
              )}
            </Box>
            <Button
              type="submit"
              disabled={isLoad}
              variant="contained"
              sx={{
                bgcolor: "#fff",
                color: "#000",
                fontWeight: "bold",
                borderRadius: 2,
                py: 1.5,
                mt: 2,
                "&:hover": { bgcolor: "#e0e0e0" },
              }}
            >
              Подтвердить запись
            </Button>
          </Stack>
        </Box>
      )}
    </Paper>
  );
};
export default DescFavor;
