import "../styles/Login.scss";
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function SignUp() {
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  //   const [phone, setPhone] = useState("");
  //   const [role, setRole] = useState("user");
  //   const [address, setAddress] = useState("");
  const [isOtpSend, setisOtpSend] = useState(false);
  const [otp, setOtp] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop the page from reloading

    try {
      const data = {
        name: fullName,
        password,
        email,
        phone: "1234567890",
        role: "admin",
        address: "123 Main Street, City, Country",
      };
      console.log(data);
      const response = await axios.post(
        "https://meeting-room-system.vercel.app/api/auth/signup",
        data
      );
      console.log(response);
      if (response?.data?.isOtpSend) {
        // ? optional chaining operator ensures our code remains safe.
        setisOtpSend(true);
      }
      console.log("Response", response);
    } catch (error) {
      console.log("Error", error);
    }
  };

  const handleOTP = async (e) => {
    e.preventDefault();

    try {
      const data = {
        otp,
        email,
      };
      console.log("Sending OTP Data:", data);

      const response = await axios.post(
        "https://staging-be-ecom.techserve4u.com/api/user/verifyotp",
        data
      ); // Add the data payload

      if (response?.data?.success) {
        alert("Registered successfull!");
        setisOtpSend(false);
      }
    } catch (error) {
      console.log("Error", error);
    }
  };

  return (
    <div className="login-form-container">
      {isOtpSend ? (
        <div className="login-form-box">
          <h2>Verify OTP</h2>
          <form onSubmit={handleOTP} className="login-form">
            <div className="form-group">
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
            </div>
            <button type="submit">Send & Verify</button>
          </form>
        </div>
      ) : (
        <div className="login-form-box">
          <h2>Sign up page</h2>
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)} //control the input
                placeholder="Full Name"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Erter your email"
                required //required attribute makes sure the user fills in the email before submitting the form.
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
            {/* add phone, role, address */}
            {/* <div className="form-group">
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                required
              />
            </div>
            <div className="form-group">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="form-group">
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your address"
                required
              />
            </div> */}

            <button>Sign Up</button>
          </form>

          <Link to="/sign-in">
            <p>Already have an account?</p>
          </Link>
        </div>
      )}
    </div>
  );
}

export default SignUp;
