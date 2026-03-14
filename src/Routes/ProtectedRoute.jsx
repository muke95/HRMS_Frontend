import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
};
//   const logout = () => {

//   localStorage.removeItem("token");

//   navigate("/login");
// };

export default ProtectedRoute;