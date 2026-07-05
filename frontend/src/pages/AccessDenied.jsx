import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AccessDenied = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="login-page">
      <div className="login-card" style={{ textAlign: "center" }}>
        <h1>Access Denied</h1>
        <p className="login-subtitle">
          Your account doesn't have administrator permissions required to view this system.
        </p>
        <button className="btn-primary btn-full" onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
};

export default AccessDenied;
