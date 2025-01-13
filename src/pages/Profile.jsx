import { useNavigate } from "react-router-dom";
import "../styles/Login.scss";

function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user-token"); // Clears the user's authentication token
    navigate("/sign-in"); //The user is already registered and after logged out it  will navigate the sign-in page.
  };

  return (
    <div className="profile-container">
      {" "}
      <div className="profile-card">
        <h1 style={{ color: "green", marginTop: "15px" }}>
          This is Profile Page
        </h1>
        <div className="logOut-button">
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "green",
              padding: "10px 40px",
              color: "white",
              border: "none",
              borderRadius: "10px",
              marginTop: "30px",
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;

// Use localStorage.removeItem() During Logout
// Removing the token ensures that the user's session is no longer valid. If the token remains, the user could still be considered logged in by the system.
// If the token is not removed: The app might continue to treat the user as logged in, even though they've clicked "Logout."
