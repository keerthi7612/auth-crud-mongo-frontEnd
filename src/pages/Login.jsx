import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../utils/userStorage";
import { isValidEmail } from "../utils/validate";
import { globalStyles as style } from "../styles/theme";
import { useAuth } from "../context/AuthContext";
import AlertMessage from "../components/AlertMessage";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { email, password } = form;

    if (!email || !password) {
      return setError("Email and password are required");
    }
    if (!isValidEmail(email)) {
      return setError("Invalid email format");
    }
    const users = getUsers();
    const user = users.find((u) => u.email === email);

    if (!user) {
      return setError("Email does not exist");
    }

    if (user.password !== password) {
      return setError("Incorrect password");
    }
    login(user.email);
    setSuccess("Login Successful!");
    setError("");
    setForm({ email: "", password: "" });
    setTimeout(() => {
      navigate("/profile");
    }, 1000);
  };

  return (
    <div style={style.container}>
      <div style={style.card}>
        <h2 style={style.heading}>Login</h2>
        <AlertMessage type="error" message={error} />
        <AlertMessage type="success" message={success} />

        <form onSubmit={handleSubmit}>
          <input
            style={style.input}
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            style={style.input}
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
          <button style={style.button} type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
