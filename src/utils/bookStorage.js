// src/utils/bookStorage.js

export const getBooks = () => {
  return JSON.parse(localStorage.getItem("books") || "[]");
};

export const saveBook = (book) => {
  const books = getBooks();
  books.push(book);
  localStorage.setItem("books", JSON.stringify(books));
};

export const deleteBook = (bookId) => {
  const books = getBooks();
  const updatedBooks = books.filter((book) => book.id !== bookId);
  localStorage.setItem("books", JSON.stringify(updatedBooks));
};

export const getBookById = (bookId) => {
  const books = getBooks();
  return books.find((book) => book.id === bookId);
};

export const updateBook = (bookId, updatedBook) => {
  const books = getBooks();
  const bookIndex = books.findIndex((book) => book.id === bookId);

  if (bookIndex !== -1) {
    books[bookIndex] = updatedBook;
    localStorage.setItem("books", JSON.stringify(books));
    return true;
  }
  return false;
};

export const getUserBooks = (userEmail) => {
  const books = getBooks();
  return books.filter((book) => book.userEmail === userEmail);
};
