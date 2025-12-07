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
