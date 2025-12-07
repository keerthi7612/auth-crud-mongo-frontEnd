import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { globalStyles as style } from "../styles/theme";
import { useAuth } from "../context/AuthContext";
import { saveBook, getBooks } from "../utils/bookStorage";
import AlertMessage from "../components/AlertMessage";

const AddBook = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    bookName: "",
    description: "",
    image: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError("Image size should be less than 2MB");
        return;
      }

      if (!file.type.startsWith("image/")) {
        setError("Please upload a valid image file");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setForm({ ...form, image: reader.result });
      };
      reader.readAsDataURL(file);
      setError("");
    }
  };
  const isDuplicateBook = (bookName) => {
    const allBooks = getBooks();
    return allBooks.some(
      (book) =>
        book.bookName.toLowerCase() === bookName.toLowerCase() &&
        book.userEmail === user.email
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { bookName } = form;
    if (!bookName.trim()) {
      return setError("Book name is required");
    }

    if (bookName.trim().length < 3) {
      return setError("Book name must be at least 3 characters");
    }

    if (isDuplicateBook(bookName.trim())) {
      return setError("You already have a book with this name");
    }
    const book = {
      id: Date.now().toString(),
      bookName: bookName.trim(),
      description: form.description.trim(),
      image: form.image,
      userEmail: user.email,
      userName: user.name,
      createdAt: new Date().toISOString(),
    };

    saveBook(book);

    setSuccess("Book added successfully!");
    setError("");
    setForm({ bookName: "", description: "", image: "" });
    setImagePreview("");

    setTimeout(() => {
      navigate("/books");
    }, 1000);
  };

  const removeImage = () => {
    setImagePreview("");
    setForm({ ...form, image: "" });
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div style={style.container}>
      <div style={style.card}>
        <h2 style={style.heading}>Add New Book</h2>
        <AlertMessage type="error" message={error} />
        <AlertMessage type="success" message={success} />
        <form onSubmit={handleSubmit}>
          <input
            style={style.input}
            name="bookName"
            placeholder="Book Name *"
            value={form.bookName}
            onChange={handleChange}
          />

          <textarea
            style={{
              ...style.input,
              minHeight: "100px",
              resize: "vertical",
              fontFamily: "inherit",
            }}
            name="description"
            placeholder="Description (Optional)"
            value={form.description}
            onChange={handleChange}
          />

          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "#333",
                fontSize: "14px",
              }}
            >
              Book Image (Optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "14px",
                boxSizing: "border-box",
              }}
            />
          </div>

          {imagePreview && (
            <div
              style={{
                marginBottom: "15px",
                position: "relative",
                textAlign: "center",
              }}
            >
              <img
                src={imagePreview}
                alt="Preview"
                style={{
                  maxWidth: "100%",
                  maxHeight: "200px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                }}
              />
              <button
                type="button"
                onClick={removeImage}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "50%",
                  width: "30px",
                  height: "30px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
              >
                ×
              </button>
            </div>
          )}

          <button style={style.button} type="submit">
            Add Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
