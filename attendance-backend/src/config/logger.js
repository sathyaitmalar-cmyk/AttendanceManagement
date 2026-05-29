const fs = require("fs");

const path = require("path");

const moment = require("moment");

const logMessage = (message) => {

   const date = moment().format("DD-MM-YYYY");

   const time = moment().format("HH:mm:ss");

   const logFile = path.join(
      __dirname,
      "../logs",
      `${date}.txt`
   );

   const logText =
      `[${time}] ${message}\n`;

   fs.appendFileSync(logFile, logText);

};

module.exports = logMessage;