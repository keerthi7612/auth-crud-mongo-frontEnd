
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { globalStyles as style } from "../styles/theme";
import { getBooks, deleteBook } from "../utils/bookStorage";

const Books = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = () => {
    const allBooks = getBooks();
    setBooks(allBooks);
  };

  const handleDelete = (bookId, userEmail) => {

    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
      alert("Please login to delete books");
      navigate("/login");
      return;
    }

    if (loggedInUser !== userEmail) {
      alert("You can only delete your own books");
      return;
    }

    if (window.confirm("Are you sure you want to delete this book?")) {
      deleteBook(bookId);
      loadBooks();
    }
  };

  const handleEdit = (bookId, userEmail) => {
    
    const loggedInUser = localStorage.getItem("loggedInUser");

   
    if (!loggedInUser) {
      alert("Please login to edit books");
      navigate("/login");
      return;
    }

    if (loggedInUser !== userEmail) {
      alert("You can only edit your own books");
      return;
    }

    navigate(`/edit-book/${bookId}`);
  };

  const isLoggedIn = () => {
    return localStorage.getItem("loggedInUser") !== null;
  };

  const currentUserEmail = localStorage.getItem("loggedInUser");

  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    marginBottom: "20px",
    display: "flex",
    gap: "20px",
    alignItems: "flex-start",
  };

  const imageContainerStyle = {
    flexShrink: 0,
    width: "150px",
    height: "150px",
    borderRadius: "8px",
    overflow: "hidden",
    backgroundColor: "#f0f0f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const noImageStyle = {
    color: "#999",
    fontSize: "14px",
    textAlign: "center",
  };

  const contentStyle = {
    flex: 1,
  };

  const buttonContainerStyle = {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  };

  const editButtonStyle = {
    padding: "8px 16px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  };

  const deleteButtonStyle = {
    padding: "8px 16px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  };

  const addButtonStyle = {
    ...style.button,
    maxWidth: "200px",
    marginBottom: "20px",
  };

  return (
    <div
      style={{
        ...style.container,
        alignItems: "flex-start",
        paddingTop: "40px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "900px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <h2 style={style.heading}>All Books</h2>
          {isLoggedIn() && (
            <button
              style={addButtonStyle}
              onClick={() => navigate("/add-book")}
            >
              + Add New Book
            </button>
          )}
        </div>

        {books.length === 0 ? (
          <div style={style.card}>
            <p style={{ textAlign: "center", color: "#666" }}>
              No books added yet.{" "}
              {isLoggedIn()
                ? 'Click "Add New Book" to get started!'
                : "Please login to add books."}
            </p>
          </div>
        ) : (
          books.map((book) => (
            <div key={book.id} style={cardStyle}>
              <div style={imageContainerStyle}>
                {book.image ? (
                  <img
                    src={book.image}
                    alt={book.bookName}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <p style={noImageStyle}>No Image</p>
                )}
              </div>
              <div style={contentStyle}>
                <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>
                  {book.bookName}
                </h3>
                {book.description && (
                  <p
                    style={{
                      margin: "0 0 10px 0",
                      color: "#666",
                      lineHeight: "1.5",
                    }}
                  >
                    {book.description}
                  </p>
                )}
                <p style={{ margin: "5px 0", color: "#999", fontSize: "14px" }}>
                  Added by: <strong>{book.userName}</strong>
                </p>
                <p style={{ margin: "5px 0", color: "#999", fontSize: "14px" }}>
                  Date: {new Date(book.createdAt).toLocaleDateString()}
                </p>
                {isLoggedIn() && currentUserEmail === book.userEmail && (
                  <div style={buttonContainerStyle}>
                    <button
                      style={editButtonStyle}
                      onClick={() => handleEdit(book.id, book.userEmail)}
                    >
                      Edit
                    </button>
                    <button
                      style={deleteButtonStyle}
                      onClick={() => handleDelete(book.id, book.userEmail)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Books;
