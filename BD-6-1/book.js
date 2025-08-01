let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
  { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
  { id: 4, title: "The Catcher in the Rye", author: "J.D. Salinger" },
];

function getBooks() {
  return books;
}

function getBookById(id) {
  let book = books.find((book) => book.id === id);
  return book;
}

function addBook(book) {
  let newBook = { id: books.length + 1, ...book };
  books.push(newBook);
  return newBook;
}

module.exports = {
  getBooks,
  addBook,
  getBookById,
};
