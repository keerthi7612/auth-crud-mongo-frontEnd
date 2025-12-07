import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { globalStyles as style } from "../styles/theme";
import { useAuth } from "../context/AuthContext";
import { getBookById, updateBook } from "../utils/bookStorage";

const EditBook = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({
    bookName: "",
    description: "",
    image: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    const book = getBookById(id);
    if (!book) {
      setError("Book not found");
      setLoading(false);
      return;
    }
    if (book.userEmail !== user.email) {
      setError("You don't have permission to edit this book");
      setLoading(false);
      return;
    }
    setForm({
      bookName: book.bookName,
      description: book.description || "",
      image: book.image || "",
    });
    if (book.image) {
      setImagePreview(book.image);
    }
    setLoading(false);
  }, [user, navigate, id]);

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

  const handleSubmit = (e) => {
    e.preventDefault();

    const { bookName } = form;

    if (!bookName.trim()) {
      return setError("Book name is required");
    }

    if (bookName.trim().length < 3) {
      return setError("Book name must be at least 3 characters");
    }

    const book = getBookById(id);
    const updatedBook = {
      ...book,
      bookName: bookName.trim(),
      description: form.description.trim(),
      image: form.image,
      updatedAt: new Date().toISOString(),
    };

    updateBook(id, updatedBook);

    setSuccess("Book updated successfully!");
    setError("");

    setTimeout(() => {
      navigate("/books");
    }, 1500);
  };

  const removeImage = () => {
    setImagePreview("");
    setForm({ ...form, image: "" });
  };

  if (loading) return <p>Loading...</p>;

  if (error && !form.bookName) {
    return (
      <div style={style.container}>
        <div style={style.card}>
          <p style={{ color: "red", textAlign: "center" }}>{error}</p>
          <button
            style={{ ...style.button, marginTop: "20px" }}
            onClick={() => navigate("/books")}
          >
            Back to Books
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={style.container}>
      <div style={style.card}>
        <h2 style={style.heading}>Edit Book</h2>

        {error && (
          <p
            style={{
              ...style.error,
              backgroundColor: "#FFBABA",
              padding: "10px",
              borderRadius: "6px",
            }}
          >
            {error}
          </p>
        )}

        {success && (
          <p
            style={{
              ...style.error,
              backgroundColor: "#C8FFC8",
              color: "#006400",
              padding: "10px",
              borderRadius: "6px",
            }}
          >
            {success}
          </p>
        )}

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
            Update Book
          </button>
          <button
            type="button"
            style={{
              ...style.button,
              backgroundColor: "#6c757d",
              marginTop: "10px",
            }}
            onClick={() => navigate("/books")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditBook;
