const express = require("express");

const router = express.Router();


// AUTH ROUTES
router.use(

   "/auth",

   require("./authRoutes")

);


// EMPLOYEE ROUTES
router.use(

   "/employees",

   require("./employeeRoutes")

);
//ATTENDANCE ROUTES 
router.use(

   "/attendance",

   require("./attendanceRoutes")

);


module.exports = router;