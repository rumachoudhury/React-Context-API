import "../styles/Login.scss";
import { useNavigate } from "react-router-dom";
// import  { Link } from "react-router-dom";
import SignInLink from "../components/SignInLink";
import { useState } from "react";
import axios from "axios";
import { useContext } from "react";
import { userContext } from "../App";

function SignIn() {
  const userContextData = useContext(userContext); //useContext
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop the page from reloading

    try {
      const data = { email, password }; // Correct payload structure
      console.log(data);
      const response = await axios.post(
        "https://meeting-room-system.vercel.app/api/auth/login",
        data
      );
      console.log(response);

      const token = response?.data?.token; //token is stored in the response's data object.The token is used for authentication in API requests.

      if (token) {
        localStorage.setItem("user-token", token); //stores the token in the browser's localStorage if it's available.
      }
      //   console.log("Token", token);
      setTimeout(() => {
        navigate("/profile");
      }, 500);

      //   console.log(response?.data);
    } catch (error) {
      alert("Error login!");
      console.log("Error", error);
    }
  };

  console.log("userContextData:", userContextData);

  return (
    <div className="login-form-container">
      <div className="login-form-box">
        <h2>Sign in page</h2>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Erter your email"
              required
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Erter your password"
              required
            />
          </div>
          <button>Sign In</button>
        </form>

        {/* call the SignInLink component here passinig text */}
        <SignInLink text="Create a new account" />

        {/* <Link to="/sign-up">
          <p>Create a new account</p>
        </Link> */}
      </div>
    </div>
  );
}

export default SignIn;

//This code checks if a valid token exists in the response from an API, and if so, it stores the token in the browser's localStorage for later use.The data will stay even after the user refreshes or closes the browser until it's manually cleared. The token can be used to authenticate subsequent requests to the server, making it an important part of handling user authentication in web applications.
