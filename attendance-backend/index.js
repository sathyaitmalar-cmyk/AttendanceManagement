require("dotenv").config();

const express = require("express");

const cors = require("cors");

const db = require("./src/config/db");

const routes =
require("./src/routes");

const app = express();


// MIDDLEWARES
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({

   extended: true

}));


// API ROUTES
app.use("/api", routes);


// STATIC FILES
app.use(

   "/uploads",

   express.static("src/uploads")

);
app.use(

   "/uploads",

   express.static("src/uploads")

);


// DATABASE CONNECTION
db.getConnection()

.then(() => {

   console.log(
      "Database Connected"
   );

})

.catch((err) => {

   console.log(err);

});


// HEALTH CHECK
app.get("/", (req, res) => {

   res.json({

      success: true,

      message:
         "Attendance Backend Running"

   });

});


// SERVER
const PORT =
process.env.PORT || 5001;


app.listen(PORT, () => {

   console.log(

      `Server running on ${PORT}`

   );

});