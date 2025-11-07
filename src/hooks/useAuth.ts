import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../core/store/store";
import { setAuthUser, logout } from "../core/store/authSlice";
import { User } from "../types/user.model";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const authState = useSelector((state: RootState) => state.auth);

  const loginAuth = (user: User.Data) => {
    dispatch(setAuthUser(user));
  };

  const logoutUser = () => {
    dispatch(logout());
  };

  return {
    authState,
    loginAuth,
    logoutUser,
  };
};
