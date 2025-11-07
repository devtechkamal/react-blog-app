import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Dropdown from "./Dropdown";
import { CircleUser } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import Button from "./Button";
import { logout } from "../../core/services/auth.service";
import { AppDispatch, RootState } from "../../core/store/store";
import { setAuthUser } from "../../core/store/authSlice";

interface NavbarProps {
  isAuthenticated?: boolean;
}

const Navbar = ({ isAuthenticated = false }: NavbarProps) => {
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();

  const { user } = useSelector((state: RootState) => state.auth);

  const onLogout = async () => {
    const { success, message } = await logout();

    if (success) {
      toast.success(message);
      dispatch(setAuthUser(null));
      navigate("/login");
    }
  };

  return (
    <div className="flex bg-white shadow">
      <div className="flex justify-between items-center max-w-7xl w-full mx-auto py-3 px-4 sm:px-0">
        <h3 className="font-bold">
          <Link to={"/"}>React Blog Application</Link>
        </h3>
        <div className="flex text-sm font-medium gap-5">
          <Link to={"/"} className="hover:text-primary-500">
            Home
          </Link>
          <Link to={"/"} className="hover:text-primary-500">
            Category
          </Link>
          <Link to={"/about"} className="hover:text-primary-500">
            About
          </Link>
        </div>
        <div className="flex gap-2">
          {isAuthenticated && (
            <>
              <Dropdown
                content={
                  <>
                    <div className="flex flex-col">
                      <div className="px-4 py-2 text-sm border-b border-gray-200">
                        <div>{user?.name}</div>
                        <div className="font-medium truncate">
                          {user?.email}
                        </div>
                      </div>
                      <ul className="text-sm">
                        <li>
                          <a
                            href="#"
                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                          >
                            Dashboard
                          </a>
                        </li>
                        <li>
                          <span
                            onClick={onLogout}
                            className="block cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                          >
                            Sign out
                          </span>
                        </li>
                      </ul>
                    </div>
                  </>
                }
              >
                <CircleUser size={18} />
              </Dropdown>
            </>
          )}
          {!isAuthenticated && (
            <>
              <Button type="link" href={"/login"} variant="primary">
                Login
              </Button>
              <Button type="link" href={"/register"}>
                Register
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
