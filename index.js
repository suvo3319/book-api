const express = require("express");
const bookRouter = require("./routes/books.routes");
const { logger } = require("./middleware/customMiddleware");

const app = express();
const port = 8000;
app.use(express.json());
app.use(logger);

app.use("/books", bookRouter);

app.listen(port, () => {
  console.log("listening to the port...");
});
