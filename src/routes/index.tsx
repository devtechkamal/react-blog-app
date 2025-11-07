import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Dashboard from "../pages/user/Dashboard";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import Users from "../pages/user/Users";
import Category from "../pages/user/Category";
import Blogs from "../pages/user/Blogs";
import Settings from "../pages/user/Settings";
import MainLayout from "../components/layout/MainLayout";
import PrivateRoute from "./PrivateRoute";
import UserHasAccess from "./UserHasAccess";

const Routes = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "user",
        children: [
          {
            path: "",
            element: <Dashboard />,
          },
          {
            path: "users",
            element: (
              <UserHasAccess>
                <Users />
              </UserHasAccess>
            ),
          },
          {
            path: "category",
            element: (
              <UserHasAccess>
                <Category />
              </UserHasAccess>
            ),
          },
          {
            path: "blogs",
            element: <Blogs />,
          },
          {
            path: "settings",
            element: <Settings />,
          },
        ],
      },
    ],
  },
]);

export default Routes;
