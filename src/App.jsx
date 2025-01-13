import "./App.css";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Profile from "./pages/Profile";
import { createContext } from "react";
import { useState } from "react";
import PrivateRoute from "./components/Shared/PrivateRoute";

export const userContext = createContext(); // Create the Context and export it so it can be used in other components.

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("user-token") || null
  );
  return (
    <userContext.Provider value={{ token }}>
      {/* Provide the context value (token) to all child components */}
      <Routes>
        <Route path="/sign-in" element={<SignIn />}></Route>
        <Route path="/sign-up" element={<SignUp />}></Route>
        {/* <Route path="/profile" element={<Profile />}></Route> */}
        <Route
          path="/profile"
          element={<PrivateRoute element={<Profile />} />}
        ></Route>
      </Routes>
    </userContext.Provider>
  );
}

export default App;
