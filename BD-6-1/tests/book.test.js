const { getBooks, getBookById, addBook } = require("../book");

describe("Books Functions :", () => {
  // to test the getBooks function
  it("should return all books", () => {
    let books = getBooks();
    expect(books.length).toBe(4);
    expect(books).toEqual([
      { id: 1, title: "1984", author: "George Orwell" },
      { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
      { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
      { id: 4, title: "The Catcher in the Rye", author: "J.D. Salinger" },
    ]);
  });

  // to test the getBookById function
  it("should return a book by id", () => {
    let book = getBookById(1);
    expect(book).toEqual({ id: 1, title: "1984", author: "George Orwell" });
  });

  // to test the getBookById function for Undefined
  it("should return undefined when not available", () => {
    let book = getBookById(99);
    expect(book).toBeUndefined();
  });

  // to test the addBook function
  it("should add a new book", () =>{
    let newBook = { title: "Sanm", author: "Santos" };
    let addedBook = addBook(newBook);

    expect(addedBook).toEqual({ id: 5, title: "Sanm", author: "Santos" });
    expect(getBooks().length).toBe(5);
  })
  
});
