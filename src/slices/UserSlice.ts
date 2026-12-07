import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const UserInfo = createSlice({
  name: "contactInfo",
  initialState: {
    _id: "",
  },
  reducers: {
    setUserId(state, action: PayloadAction<string>) {
      state._id = action.payload;
    },
  },
});

export const { setUserId } = UserInfo.actions;
export default UserInfo.reducer;
