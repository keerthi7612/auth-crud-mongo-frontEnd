import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  isValidEmail,
  isValidPhone,
  isValidPassword,
  isDuplicateUser,
} from "../utils/validate";
import { getUsers, saveUser } from "../utils/userStorage";
import { globalStyles as style } from "../styles/theme";
import AlertMessage from "../components/AlertMessage";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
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

    const { name, email, phone, password } = form;

    if (!name || !email || !phone || !password) {
      return setError("All fields are required");
    }

    if (!isValidEmail(email)) {
      return setError("Enter a valid email");
    }

    if (!isValidPhone(phone)) {
      return setError("Enter a valid 10-digit phone number");
    }

    if (!isValidPassword(password)) {
      return setError("Password must be at least 6 characters");
    }

    const users = getUsers();
    if (isDuplicateUser(email, phone, users)) {
      return setError("User already exists (email or phone)");
    }

    saveUser({ name, email, phone, password });
    setSuccess("Registered Successfully!");
    setError("");
    setForm({ name: "", email: "", phone: "", password: "" });

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div style={style.container}>
      <div style={style.card}>
        <AlertMessage type="error" message={error} />
        <AlertMessage type="success" message={success} />

        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <input
            style={style.input}
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            style={style.input}
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            style={style.input}
            name="phone"
            placeholder="Phone"
            value={form.phone}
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
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
