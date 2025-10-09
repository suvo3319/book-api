const { BOOKS } = require("../models/db/books");

exports.getAllBooks = (req, res) => {
  res.json(BOOKS);
};

exports.getBooksById = (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json(`please send id as a number only`);
  }
  const book = BOOKS.find((book) => book.id === id);
  if (book) {
    return res.json(book);
  }
  res.status(404).json(`book id ${req.params.id} not found`);
};

exports.addBooks = (req, res) => {
  const data = req.body;
  if (!data.title || !data.author) {
    return res.status(400).json({ error: "pls provide necessary details" });
  }
  const id = BOOKS.length + 1;
  const payload = { ...data, id };
  BOOKS.push(payload);
  res.status(201).json("Data pushed");
};

exports.deleteBookById = (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json(`please send id as a number only`);
  }
  const indexToDelete = BOOKS.findIndex((b) => b.id === id);
  if (indexToDelete < 0) {
    return res.status(404).json(`Book id ${id} not found.`);
  }
  BOOKS.splice(indexToDelete, 1);
  res.json("Suceessfully deleted");
};
