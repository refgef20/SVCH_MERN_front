import { Master } from "../Masters/IMaster";
import { Favor } from "./IFavor";

export interface Appointments {
  data: string;
  status: string | "создана";
  master: string;
  servise: string;
  user: string;
}

export interface AppointmentsMastFav {
  id: number;
  date: string;
  status: string | "создана";
  Master: Master;
  Favor: Favor;
}
