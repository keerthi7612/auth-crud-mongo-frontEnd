/*
import { globalStyles as style } from "../styles/theme";

const Home = () => {
  return (
    <div style={style.container}>
      <div style={style.card}>
        <h1 style={style.heading}>Welcome to My App</h1>
        <p style={{ textAlign: "center" }}>
          This is the Home page. Use the Navbar to Register, Login, or see your
          Profile.
        </p>
      </div>
    </div>
  );
};

export default Home;
*/

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { homeStyles } from "../styles/homeStyles";

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleHover = (e) => {
    e.target.style.transform = "translateY(-5px)";
    e.target.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
  };

  const handleHoverOut = (e) => {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
  };

  const handleFeatureHover = (e) => {
    e.currentTarget.style.transform = "translateY(-5px) scale(1.05)";
    e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.15)";
  };

  const handleFeatureHoverOut = (e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)";
    e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
  };

  return (
    <>
      <style>{homeStyles.animationKeyframes}</style>
      <div style={homeStyles.containerStyle}>
        <div style={homeStyles.contentStyle}>
          <h1 style={homeStyles.headingStyle}>📚 BookShelf</h1>
          <p style={homeStyles.subtitleStyle}>
            Your Personal Book Management Hub
          </p>

          {user && (
            <div style={homeStyles.welcomeStyle}>
              👋 Welcome back, <strong>{user.name}</strong>!
            </div>
          )}

          <p style={homeStyles.descriptionStyle}>
            Discover, add, and manage your favorite books all in one place
          </p>

          <div style={homeStyles.buttonContainerStyle}>
            {user ? (
              <>
                <button
                  style={homeStyles.primaryButtonStyle}
                  onMouseEnter={handleHover}
                  onMouseLeave={handleHoverOut}
                  onClick={() => navigate("/add-book")}
                >
                  ➕ Add New Book
                </button>
                <button
                  style={homeStyles.secondaryButtonStyle}
                  onMouseEnter={handleHover}
                  onMouseLeave={handleHoverOut}
                  onClick={() => navigate("/books")}
                >
                  📖 View All Books
                </button>
              </>
            ) : (
              <>
                <button
                  style={homeStyles.primaryButtonStyle}
                  onMouseEnter={handleHover}
                  onMouseLeave={handleHoverOut}
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>
                <button
                  style={homeStyles.secondaryButtonStyle}
                  onMouseEnter={handleHover}
                  onMouseLeave={handleHoverOut}
                  onClick={() => navigate("/register")}
                >
                  Register
                </button>
              </>
            )}
          </div>

          <div style={homeStyles.featureContainerStyle}>
            <div
              style={homeStyles.featureCardStyle}
              onMouseEnter={handleFeatureHover}
              onMouseLeave={handleFeatureHoverOut}
            >
              <div style={homeStyles.featureIconStyle}>📝</div>
              <div style={homeStyles.featureTextStyle}>Add Books</div>
            </div>
            <div
              style={homeStyles.featureCardStyle}
              onMouseEnter={handleFeatureHover}
              onMouseLeave={handleFeatureHoverOut}
            >
              <div style={homeStyles.featureIconStyle}>🔍</div>
              <div style={homeStyles.featureTextStyle}>Browse</div>
            </div>
            <div
              style={homeStyles.featureCardStyle}
              onMouseEnter={handleFeatureHover}
              onMouseLeave={handleFeatureHoverOut}
            >
              <div style={homeStyles.featureIconStyle}>✏️</div>
              <div style={homeStyles.featureTextStyle}>Edit</div>
            </div>
            <div
              style={homeStyles.featureCardStyle}
              onMouseEnter={handleFeatureHover}
              onMouseLeave={handleFeatureHoverOut}
            >
              <div style={homeStyles.featureIconStyle}>🗑️</div>
              <div style={homeStyles.featureTextStyle}>Delete</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
