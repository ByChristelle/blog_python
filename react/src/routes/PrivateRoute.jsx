import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="glass-panel" style={{ margin: "2rem auto", maxWidth: 420, padding: "1.2rem" }}>Chargement...</p>;
  }
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default PrivateRoute;
