import { Navigate, Outlet } from "react-router-dom";
import { useUserContext } from "./UserContext";

interface AuthRouteProps {
  type: "private" | "public";
}

function AuthRoute({ type }: AuthRouteProps) {
  const { user } = useUserContext();

  if (type === "private") {
    return user ? <Outlet /> : <Navigate to="/" replace />;
  }

  return user ? <Navigate to="/home" replace /> : <Outlet />;
}

export default AuthRoute;
