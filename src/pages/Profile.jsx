import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { globalStyles as style } from "../styles/theme";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={style.container}>
      <div style={style.card}>
        <h2 style={style.heading}>User Profile</h2>
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Phone:</strong> {user.phone}
        </p>
      </div>
    </div>
  );
};

export default Profile;
