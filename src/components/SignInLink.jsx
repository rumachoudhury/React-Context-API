import { Link } from "react-router-dom";
import { useContext } from "react";
import { userContext } from "../App";

function SignInLink({ text }) {
  // receives a text prop here
  const userContextData = useContext(userContext);

  console.log("userContextData form SignInLink component:", userContextData);

  return (
    <Link to="/sign-up">
      <p>{text}</p>
    </Link>
  );
}

export default SignInLink;
