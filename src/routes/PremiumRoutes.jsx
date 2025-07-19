import { Navigate, useLocation } from "react-router";
import { use } from "react";
import { AuthContext } from "../Contexts/AuthContext/AuthProvider";
import useUserRole from "../hooks/useUserRole";
import Spinner from "../components/Spinner";

const PremiumRoutes = ({ children }) => {
  const { user, loading } = use(AuthContext);
  const { isPremium, roleLoading } = useUserRole(); // assumes this includes premiumTaken
  const location = useLocation();

  if (loading || roleLoading) return <div className="flex items-center justify-center h-screen">
      <Spinner type="spinner" size="lg" color="primary" />
    </div>


  if (!user || !isPremium) {
    return <Navigate to="/subscription" state={{ from: location }} />;
  }

  return children;
};

export default PremiumRoutes;
