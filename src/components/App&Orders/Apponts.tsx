import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { Appointments, AppointmentsMastFav } from "../Favor/IAppoints";
import { AppDispatch, RootState } from "../../store";
import { useEffect } from "react";
import "./app&ord.css";
import axios from "axios";

const Appoint = () => {
  const dispatch = useDispatch();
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
    } else {
      alert("Пока записей нет");
    }
  }, [reload, userId]);

  async function UpdStat(id: string) {
    try {
      console.log(id);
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
    <div className="section-block" style={{ marginBottom: "40px" }}>
      <button
        className="btn-cancel order-card-value"
        style={{ maxWidth: 180, margin: 20 }}
        onClick={() => {
          SortData();
        }}
      >
        Сортировать по дате
      </button>
      <h3 className="h3-zap">Подтверждённые услуги</h3>

      {appoints.map(
        (appoint) =>
          appoint.status === "подтверждено" && (
            <div key={appoint._id} className="order-card" style={{}}>
              <div>
                <p className="p-ied">Услуга</p>
                <h4 style={{ fontSize: "18px", fontWeight: "600", margin: 0 }}>
                  {appoint.servise?.title}
                </h4>
              </div>
              <div>
                <p className="p-ied">Мастер</p>
                <p className="p-ed">{appoint.master?.name}</p>
              </div>
              <div>
                <p className="p-ied">Дата и время</p>
                <p className="p-ed">{appoint.data}</p>
              </div>
              <div>
                <p className="p-ied">Пользователь</p>
                <p className="p-ed">{appoint.user.name}</p>
              </div>
              <div>
                <button
                  onClick={() => {
                    const id = appoint._id;
                    console.log(id);
                    UpdStat(id);
                  }}
                  className="btn-cancel"
                >
                  Отменить
                </button>
              </div>
            </div>
          ),
      )}
      <h3 className="h3-zap">Отменённые услуги</h3>
      {appoints.map(
        (appoint) =>
          appoint.status === "отменено" && (
            <div key={appoint._id} className="order-card" style={{}}>
              <div>
                <p className="p-ied">Услуга</p>
                <h4 style={{ fontSize: "18px", fontWeight: "600", margin: 0 }}>
                  {appoint.servise?.title}
                </h4>
              </div>
              <div>
                <p className="p-ied">Мастер</p>
                <p className="p-ed">{appoint.master?.name}</p>
              </div>
              <div>
                <p className="p-ied">Дата и время</p>
                <p className="p-ed">{appoint.data}</p>
              </div>
              <div>
                <p className="p-ied">Пользователь</p>
                <p className="p-ed">{appoint.user.name}</p>
              </div>
            </div>
          ),
      )}
    </div>
  );
};
export default Appoint;
