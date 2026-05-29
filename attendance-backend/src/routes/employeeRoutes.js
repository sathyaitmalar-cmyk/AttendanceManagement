const router = require("express").Router();

const controller =
require("../controllers/employee/employeeController");

const authMiddleware =
require("../middleware/authMiddleware");

const upload =
require("../middleware/uploadMiddleware");



// ADD EMPLOYEE
router.post(

   "/",

   upload.single("profile_image"),

   controller.addEmployee

);


// GET ALL EMPLOYEES
router.get(

   "/",

   authMiddleware,

   controller.getAllEmployees

);


// GET SINGLE EMPLOYEE
router.get(

   "/:id",

   authMiddleware,

   controller.getEmployeeById

);



// UPDATE EMPLOYEE
router.put(

   "/:id",

   authMiddleware,

   upload.single("profile_image"),

   controller.updateEmployee

);


// DELETE EMPLOYEE
router.delete(

   "/:id",

   authMiddleware,

   controller.deleteEmployee

);

// REGISTER FACE
router.post(

   "/:id/register-face",

   authMiddleware,

   upload.single("face_image"),

   controller.registerFace

);
module.exports = router;
