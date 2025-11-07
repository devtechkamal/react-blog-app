import { Outlet } from "react-router-dom";
import Navbar from "../common/Navbar";
import { useAuth } from "../../hooks/useAuth";

const MainLayout = () => {
  const { authState } = useAuth();

  return (
    <div>
      <Navbar isAuthenticated={authState.isAuthenticated} />
      <main className="max-w-7xl w-full mx-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
