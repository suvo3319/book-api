const express = require("express");

const app = express();
const port = 8000;
app.use(express.json());

const books = [
  { id: 1, title: "Book One", author: "Author One" },
  { id: 2, title: "Book Two", author: "Author Two" },
];

app.get("/books", (req, res) => {
  res.json(books);
});

app.get("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json(`please send id as a number only`);
  }
  const book = books.find((book) => book.id === id);
  if (book) {
    return res.json(book);
  }
  res.status(404).json(`book id ${req.params.id} not found`);
});

app.post("/books", (req, res) => {
  const data = req.body;
  if (!data.title || !data.author) {
    return res.status(400).json({ error: "pls provide necessary details" });
  }
  const id = books.length + 1;
  const payload = { ...data, id };
  books.push(payload);
  res.status(201).json("Data pushed");
});

app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json(`please send id as a number only`);
  }
  const indexToDelete = books.findIndex((b) => b.id === id);
  if (indexToDelete < 0) {
    return res.status(404).json(`Book id ${id} not found.`);
  }
  books.splice(indexToDelete, 1);
  res.json("Suceessfully deleted");
});

app.listen(port, () => {
  console.log("listening to the port...");
});
