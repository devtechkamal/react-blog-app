import * as Yup from "yup";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AxiosError } from "axios";
import { AppDispatch, RootState } from "../../core/store/store";
import { login, me } from "../../core/services/auth.service";

import Panel from "../../components/common/Panel";
import InputLabel from "../../components/common/Form/InputLabel";
import TextInput from "../../components/common/Form/TextInput";
import InputError from "../../components/common/Form/InputError";
import Button from "../../components/common/Button";
import { useAuth } from "../../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();
  const { loginAuth, authState } = useAuth();
  // const dispatch: AppDispatch = useDispatch();
  // const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const initialValues = {
    email: "",
    password: "",
  };

  useEffect(() => {
    if (authState.isAuthenticated) {
      navigate("/user");
    }
  }, []);

  const validationSchema = Yup.object({
    email: Yup.string().email().required("Email is required"),
    password: Yup.string().min(6).required("Password is required"),
  });

  const onLogin = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const { success, message, data } = await login(values);
      if (success) {
        toast.success(message);
        loginAuth(data.user);
        navigate("/user");
      }
    },
  });

  // const getLoggedUser = async () => {
  //   try {
  //     const { data } = await me();
  //     dispatch(setAuthUser(data));
  //   } catch (error) {
  //     const { response } = error as AxiosError;
  //     if (response && response.status === 401) {
  //       dispatch(setAuthUser(null));
  //       navigate("/login");
  //     }
  //   }
  // };

  return (
    <>
      <div className="mt-6">
        <div className="w-full sm:w-1/3 mx-auto px-4 sm:px-0">
          <Panel
            title="Login"
            content={
              <form onSubmit={onLogin.handleSubmit}>
                <div className="mb-3">
                  <InputLabel
                    htmlFor="email"
                    label="Email Address"
                    required={true}
                  />
                  <TextInput
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={onLogin.values.email}
                    onChange={onLogin.handleChange}
                    onBlur={onLogin.handleBlur}
                  />
                  <InputError
                    show={(onLogin.touched.email && onLogin.errors.email) ?? ""}
                    message={onLogin.errors.email}
                    className="mt-1"
                  />
                </div>
                <div className="mb-3">
                  <InputLabel
                    htmlFor="password"
                    label="Password"
                    required={true}
                  />
                  <TextInput
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={onLogin.values.password}
                    onChange={onLogin.handleChange}
                    onBlur={onLogin.handleBlur}
                  />
                  <InputError
                    show={
                      (onLogin.touched.password && onLogin.errors.password) ??
                      ""
                    }
                    message={onLogin.errors.password}
                    className="mt-1"
                  />
                </div>
                <Button type="submit" variant="primary">
                  Login
                </Button>
              </form>
            }
          />
        </div>
      </div>
    </>
  );
};

export default Login;
