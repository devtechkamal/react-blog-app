import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

interface UserHasAccessProps {
  children: React.ReactNode;
}

const UserHasAccess = ({ children }: UserHasAccessProps) => {
  const navigate = useNavigate();
  const { authState } = useAuth();

  useEffect(() => {
    if (authState.userRole === "User") {
      navigate("/user");
    }
  }, []);

  return children;
};

export default UserHasAccess;
