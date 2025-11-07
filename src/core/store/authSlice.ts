import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../../types/user.model";

interface AuthState {
  user: User.Data | null;
  isAuthenticated: boolean;
  userRole: User.Role | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  userRole: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthUser: (state, action: PayloadAction<User.Data | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!state.user;
      state.userRole = state.user?.role ?? null;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.userRole = null;
    },
  },
});

export const { setAuthUser, logout } = authSlice.actions;
export default authSlice.reducer;
export type { AuthState };
