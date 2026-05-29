const router = require("express").Router();

const controller =
require("../controllers/attendance/attendanceController");

const authMiddleware =
require("../middleware/authMiddleware");

const upload =
require("../middleware/uploadMiddleware");


// FACE EMPLOYEES FOR SELF ATTENDANCE
router.get(

   "/face-employees",

   controller.getFaceEmployees

);


// SELF ATTENDANCE
router.post(

   "/self",

   upload.single("attendance_photo"),

   controller.selfAttendance

);



// CHECK IN
router.post(

   "/check-in",

   authMiddleware,

   controller.checkIn

);



// CHECK OUT
router.post(

   "/check-out",

   authMiddleware,

   controller.checkOut

);



// GET TODAY ATTENDANCE
router.get(

   "/today",

   authMiddleware,

   controller.getTodayAttendance

);


// REPORT FILTER OPTIONS
router.get(

   "/report/options",

   authMiddleware,

   controller.getAttendanceReportOptions

);


// MONTHLY REPORT
router.get(

   "/report/monthly",

   authMiddleware,

   controller.getMonthlyAttendanceReport

);


// DETAILED REPORT
router.get(

   "/report/detailed",

   authMiddleware,

   controller.getDetailedAttendanceReport

);




module.exports = router;
