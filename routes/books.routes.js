const express = require("express");
const router = express.Router();
const { customLogger } = require("../middleware/customMiddleware");
const controller = require("../controller/book.controller");

router.get("/", customLogger, controller.getAllBooks);

router.get("/:id", controller.getBooksById);

router.post("/", controller.addBooks);

router.delete("/:id", controller.deleteBookById);

module.exports = router;
