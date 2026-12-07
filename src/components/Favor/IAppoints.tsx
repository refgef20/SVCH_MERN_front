import { Master } from "../Masters/IMaster";
import { User } from "./DescFavor";
import { Favor } from "./IFavor";

export interface Appointments {
  data: string;
  status: string | "подтверждена";
  master: string;
  servise: string;
  user: string;
}

export interface AppointmentsMastFav {
  _id: string;
  data: string;
  status: string | "подтверждено";
  master: Omit<Master, "_id" | "phone" | "photo" | "description" | "services">;
  servise: Omit<Favor, "_id" | "description" | "category">;
  user: Omit<User, "_id">;
}
