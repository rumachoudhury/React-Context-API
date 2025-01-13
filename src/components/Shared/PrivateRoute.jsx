// import { useContext } from "react";
// import { userContext } from "../App";
import { Navigate } from "react-router-dom";

function PrivateRoute({ element }) {
  const token = localStorage.getItem("user-token");
  return token ? element : <Navigate to="/sign-in" />; // If token is avaliable it will show the element(-->profile page) otherwise it will show the sign-in page
}

export default PrivateRoute;
