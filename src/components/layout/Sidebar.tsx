import {
  LayoutDashboard,
  UsersRound,
  StickyNote,
  NotepadText,
  Settings,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const Sidebar = () => {
  const { authState } = useAuth();

  const hasAccess = () => {
    if (authState.userRole === "User") {
      return false;
    }
    return true;
  };

  return (
    <>
      <ul className="mt-4 flex flex-col text-base gap-3">
        <li>
          <Link
            to={"/user"}
            className="flex items-center p-3 font-medium text-gray-700 rounded-lg bg-gray-50 border border-gray-100 hover:text-primary-500 hover:bg-gray-100 hover:border-gray-200"
          >
            <LayoutDashboard size={18} />
            <span className="flex-1 ms-3 whitespace-nowrap">Dashboard</span>
          </Link>
        </li>
        {hasAccess() && (
          <>
            <li>
              <Link
                to={"/user/users"}
                className="flex items-center p-3 font-medium text-gray-700 rounded-lg bg-gray-50 border border-gray-100 hover:text-primary-500 hover:bg-gray-100 hover:border-gray-200"
              >
                <UsersRound size={18} />
                <span className="flex-1 ms-3 whitespace-nowrap">Users</span>
              </Link>
            </li>
            <li>
              <Link
                to={"/user/category"}
                className="flex items-center p-3 font-medium text-gray-700 rounded-lg bg-gray-50 border border-gray-100 hover:text-primary-500 hover:bg-gray-100 hover:border-gray-200"
              >
                <StickyNote size={18} />
                <span className="flex-1 ms-3 whitespace-nowrap">Category</span>
              </Link>
            </li>
          </>
        )}
        <li>
          <Link
            to={"/user/blogs"}
            className="flex items-center p-3 font-medium text-gray-700 rounded-lg bg-gray-50 border border-gray-100 hover:text-primary-500 hover:bg-gray-100 hover:border-gray-200"
          >
            <NotepadText size={18} />
            <span className="flex-1 ms-3 whitespace-nowrap">Blogs</span>
          </Link>
        </li>
        <li>
          <Link
            to={"/user/settings"}
            className="flex items-center p-3 font-medium text-gray-700 rounded-lg bg-gray-50 border border-gray-100 hover:text-primary-500 hover:bg-gray-100 hover:border-gray-200"
          >
            <Settings size={18} />
            <span className="flex-1 ms-3 whitespace-nowrap">Settings</span>
          </Link>
        </li>
      </ul>
    </>
  );
};

export default Sidebar;
