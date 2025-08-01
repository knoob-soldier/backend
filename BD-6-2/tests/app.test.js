let {app, getAuthors, getAuthorById, addAuthor} = require("../index");

let http = require("http");
const jestConfig = require("../jest.config");

jest.mock("../index.js", () => ({
  ...jest.requireActual("../index.js"),
  getAuthors: jest.fn(),
  getAuthorById: jest.fn(),
  addAuthor: jest.fn()
}))

let server;

beforeAll((done) => {
  server = http.createServer(app);
  server.listen(3000, done);
})

afterAll((done) => {
  server.close(done);
});

describe("Functions Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  })

  test("getAuthors should return all authors",() => {
    const mockAuthors = [
      { authorId: 1, name: "George Orwell", books: "1984" },
      { authorId: 2, name: "Aldous Huxley", books: "Brave New World" },
      { authorId: 3, name: "Ray Bradbury", books: "Fahrenheit 451" },
    ]

    getAuthors.mockReturnValue(mockAuthors);
    let result = getAuthors();
    expect(result).toEqual(mockAuthors);
    expect(getAuthors).toHaveBeenCalled();
  })
})