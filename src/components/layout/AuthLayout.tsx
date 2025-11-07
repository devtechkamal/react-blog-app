import { useNavigate } from "react-router-dom";
import Panel from "../common/Panel";
import Sidebar from "./Sidebar";
import { useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  const navigate = useNavigate();
  const { authState } = useAuth();

  useEffect(() => {
    if (!authState.isAuthenticated) {
      navigate("/login");
    }
  }, []);

  return (
    <>
      <div className="grid grid-cols-4 gap-6 mt-6">
        <Panel title="Navigation" content={<Sidebar />} />
        <div className="col-span-3">{children}</div>
      </div>
    </>
  );
};

export default AuthLayout;
