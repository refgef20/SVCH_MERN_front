import { Favor } from "../Favor/IFavor";

export interface Master {
  _id: string;
  name: string;
  specialization: string;
  experience: string;
  phone: string;
  photo: string;
  rating: string;
  description: string;
  services: Favor[];
}
