const express = require('express');
const app = express();
app.use(express.json());
const port = 7001;

let books = [];
let idCounter = 1;

// Add a book --->
app.post("/books", (req, res) => {
  const { title, author, genre, status } = req.body;
  if (!title || !author) {
    return res.json(400).json({ message: "Title and Author are required" });
  }
  const newBook = {
    id: idCounter++,
    title,
    author,
    genre: genre || " ",
    status: status || "To Read", // default
  }
  books.push(newBook);
  res.status(201).json(newBook)
});

// Get books --->
app.get("/books", (req, res) => {
  res.json(books);
});

// manage books --->
app.put("/books/:id", (req, res) => {
  const { id } = req.params;
  const { title, author, genre } = req.body;
  const book = books.find((b) => b.id === parseInt(id));
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  if (title) book.title = title;
  if (author) book.author = author;
  if (genre) book.genre = genre;
  console.log(title, author, genre);
  res.json(book);
});

// delete a book --->
app.delete("/books/:id", (req, res) => {
  const { id } = req.params;
  const book = books.filter((b) => b.id !== id);
  console.log(book);
  res.status(201).json({ message: "Book delete succesfully", book });
})

app.listen(port, () => {
  console.log(`server is running on http://localhost:${port}/`);
})