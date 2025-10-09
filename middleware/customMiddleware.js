const fs = require("node:fs");

exports.logger = (req, res, next) => {
  const log = `\n[${Date.now()}]: ${req.method} ${req.path}`;
  fs.appendFileSync("log.txt", log, "utf-8");
  next();
};

exports.customLogger = (req, res, next) => {
  console.log(`${req.method}: ${req.path}`);
  next(); //if we don't giove this next the middleware will not move to next middleware/route
};
