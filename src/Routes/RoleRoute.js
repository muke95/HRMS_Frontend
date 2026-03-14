import { Navigate } from "react-router-dom";

const RoleRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // Token nahi hai → login
  if (!token) {
    return <Navigate to="/login" />;
  }

  // Role match nahi hua → unauthorized ya login
  if (role && userRole !== role) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default RoleRoute;