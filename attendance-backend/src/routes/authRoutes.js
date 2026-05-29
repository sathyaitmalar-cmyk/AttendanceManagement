const router = require("express").Router();

const controller =
require("../controllers/auth/authController");


// LOGIN
router.post("/login",controller.login);


module.exports = router;