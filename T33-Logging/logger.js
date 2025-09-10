// logger.js
const { createLogger, format, transports } = require("winston");

const logger = createLogger({
  level: "info", // default log level
  format: format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.printf(info => `${info.timestamp} [${info.level.toUpperCase()}]: ${info.message}`)
  ),
  transports: [
    new transports.Console(),  // logs to console
    new transports.File({ filename: __dirname + "/app.log" })  // logs to file
  ]
});

module.exports = logger;
