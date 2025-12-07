import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { navBar as style } from "../styles/Navbar";
const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav style={style.navStyle}>
      <div style={style.leftSectionStyle}>
        <Link to="/" style={style.brandStyle}>
          My App
        </Link>
        <div style={style.navLinksStyle}>
          <Link to="/" style={style.linkStyle}>
            Home
          </Link>
          <Link to="/books" style={style.linkStyle}>
            Books
          </Link>
          <Link to="/register" style={style.linkStyle}>
            Register
          </Link>
          <Link to="/login" style={style.linkStyle}>
            Login
          </Link>
          {user && (
            <>
              <Link to="/profile" style={style.linkStyle}>
                Profile
              </Link>
              <Link to="/add-book" style={style.linkStyle}>
                Add Book
              </Link>
            </>
          )}
        </div>
      </div>
      <div>
        {user && (
          <div style={style.userInfoStyle}>
            <span style={style.userNameStyle}>{user.name}</span>
            <button style={style.buttonStyle} onClick={logout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
