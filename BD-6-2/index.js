let express = require("express");
let PORT = 3000;

let app = express();

app.use(express.json());

let authors = [
  { authorId: 1, name: "George Orwell", books: "1984" },
  { authorId: 2, name: "Aldous Huxley", books: "Brave New World" },
  { authorId: 3, name: "Ray Bradbury", books: "Fahrenheit 451" },
];

// Get all data
function getAuthors() {
  return authors;
}
app.get("/authors", (req, res) => {
  res.json(getAuthors());
});

// Get data by ID
function getAuthorById(authorId) {
  let author = authors.find((author) => author.authorId === authorId);
  return author;
}
app.get("/authors/details/:id", (req, res) => {
  let authorId = parseInt(req.params.id);
  let author = getAuthorById(authorId);
  if (author) {
    res.json(author);
  } else {
    res.status(404).send("Author not found");
  }
});

// Add new data to the array
function addAuthor(author) {
  let newAuthor = {
    authorId: author.authorId,
    name: author.name,
    books: author.book,
  };
  authors.push(newAuthor);
  return newAuthor;
}
app.post("/authors/new", (req, res) => {
  let authorId = req.query.authorId;
  let name = req.query.name;
  let book = req.query.book;
  let addedAUthor = addAuthor({ authorId, name, book });
  res.status(201).json(addedAUthor);
});

module.exports = {
  app,
  PORT,
  getAuthors,
  getAuthorById,
  addAuthor
};
