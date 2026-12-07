import { configureStore } from "@reduxjs/toolkit";
import CatalFav from "./slices/FavorSlice";
import UserInfo from "./slices/UserSlice";

const Store = configureStore({
  reducer: {
    catalServ: CatalFav,
    infoUser: UserInfo,
  },
});
export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;
export default Store;
