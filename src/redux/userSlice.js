import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  online: false,
  isLoggedIn: false,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setOnline: (state, action) => {
      state.online = action.payload;
    },
    setIsLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setUser, setOnline, setIsLoggedIn } = userSlice.actions;

export default userSlice.reducer;
