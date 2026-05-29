const Model =
require("../../models/attendance/attendanceModel");

const EmployeeModel =
require("../../models/employee/employeeModel");

const writeLog =
require("../../config/logger");




// CHECK IN
const checkIn = async (
   req,
   res
) => {

   try {

      const {

         employee_id,
         photo_in,
         remarks,
         latitude_in,
         longitude_in

      } = req.body;


      // VALIDATION
      if (!employee_id) {

         return res.status(400).json({

            success: false,

            message:
               "Employee ID required"

         });

      }


      // CURRENT DATE
      const attendance_date =
         new Date()
         .toISOString()
         .split("T")[0];


      // CURRENT TIME
      const check_in =
         new Date()
         .toTimeString()
         .split(" ")[0];


      // CHECK ALREADY ATTENDED
      const alreadyMarked =
         await Model.checkTodayAttendance(

            employee_id,

            attendance_date

         );


      // IF ALREADY EXISTS
      if (alreadyMarked) {

         return res.status(400).json({

            success: false,

            message:
               "Attendance already marked"

         });

      }


      // INSERT ATTENDANCE
      const result =
         await Model.checkIn({

            employee_id,

            attendance_date,

            check_in,

            photo_in,

            remarks,

            latitude_in,

            longitude_in

         });


      // LOG
      writeLog(

         `Attendance Check-In : ${employee_id}`

      );


      // RESPONSE
      res.status(201).json({

         success: true,

         message:
            "Check-In successful",

         attendance_id:
            result.insertId

      });

   }

   catch (err) {

      writeLog(

         `Check-In Error : ${err.message}`

      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};




// GET TODAY ATTENDANCE
const getTodayAttendance = async (
   req,
   res
) => {

   try {

      const attendance_date =
         new Date()
         .toISOString()
         .split("T")[0];


      const data =
         await Model.getTodayAttendance(

            attendance_date

         );


      res.json({

         success: true,

         count: data.length,

         data

      });

   }

   catch (err) {

      writeLog(

         `Today Attendance Error : ${err.message}`

      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};


// GET FACE EMPLOYEES FOR SELF ATTENDANCE
const getFaceEmployees = async (
   req,
   res
) => {

   try {

      const data =
         await EmployeeModel.getFaceRegisteredEmployees();

      res.json({

         success: true,

         count: data.length,

         data

      });

   }

   catch (err) {

      writeLog(

         `Face Employees Error : ${err.message}`

      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};


// SELF ATTENDANCE
const selfAttendance = async (
   req,
   res
) => {

   try {

      const {

         employee_id,
         latitude,
         longitude,
         match_score

      } = req.body;


      if (!employee_id) {

         return res.status(400).json({

            success: false,

            message:
               "Employee ID required"

         });

      }


      if (!req.file) {

         return res.status(400).json({

            success: false,

            message:
               "Attendance photo required"

         });

      }


      const employee =
         await EmployeeModel.getEmployeeById(employee_id);

      if (
         !employee ||
         employee.status !== "Y" ||
         employee.face_registered !== "Y"
      ) {

         return res.status(404).json({

            success: false,

            message:
               "Face registered employee not found"

         });

      }


      const attendance_date =
         new Date()
         .toISOString()
         .split("T")[0];

      const currentTime =
         new Date()
         .toTimeString()
         .split(" ")[0];

      const photoPath =
         `/uploads/${req.file.filename}`;

      const attendance =
         await Model.getTodayAttendanceByEmployee(

            employee_id,

            attendance_date

         );


      if (!attendance) {

         const result =
            await Model.checkIn({

               employee_id,

               attendance_date,

               check_in: currentTime,

               photo_in: photoPath,

               remarks:
                  match_score
                     ? `Self attendance match score: ${match_score}`
                     : "Self attendance",

               latitude_in: latitude,

               longitude_in: longitude

            });

         writeLog(

            `Self Attendance Check-In : ${employee_id}`

         );

         return res.status(201).json({

            success: true,

            action: "check-in",

            message:
               "Intime recorded successfully",

            attendance_id:
               result.insertId,

            employee

         });

      }


      if (attendance.check_out) {

         return res.status(400).json({

            success: false,

            message:
               "Attendance already completed for today"

         });

      }


      await Model.checkOut(

         attendance.id,

         {

            check_out: currentTime,

            photo_out: photoPath,

            latitude_out: latitude,

            longitude_out: longitude

         }

      );

      writeLog(

         `Self Attendance Check-Out : ${employee_id}`

      );

      return res.json({

         success: true,

         action: "check-out",

         message:
            "Outtime recorded successfully",

         employee

      });

   }

   catch (err) {

      writeLog(

         `Self Attendance Error : ${err.message}`

      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};
// CHECK OUT
const checkOut = async (
   req,
   res
) => {

   try {

      const {

         employee_id,
         photo_out,
         latitude_out,
         longitude_out

      } = req.body;


      // VALIDATION
      if (!employee_id) {

         return res.status(400).json({

            success: false,

            message:
               "Employee ID required"

         });

      }


      // CURRENT DATE
      const attendance_date =
         new Date()
         .toISOString()
         .split("T")[0];


      // CURRENT TIME
      const check_out =
         new Date()
         .toTimeString()
         .split(" ")[0];


      // FIND TODAY ATTENDANCE
      const attendance =
         await Model.getTodayAttendanceByEmployee(

            employee_id,

            attendance_date

         );


      // CHECK ATTENDANCE EXISTS
      if (!attendance) {

         return res.status(404).json({

            success: false,

            message:
               "Check-In not found"

         });

      }


      // ALREADY CHECKED OUT
      if (attendance.check_out) {

         return res.status(400).json({

            success: false,

            message:
               "Already checked out"

         });

      }


      // UPDATE CHECK OUT
      await Model.checkOut(

         attendance.id,

         {

            check_out,

            photo_out,

            latitude_out,

            longitude_out

         }

      );


      // LOG
      writeLog(

         `Attendance Check-Out : ${employee_id}`

      );


      // RESPONSE
      res.json({

         success: true,

         message:
            "Check-Out successful"

      });

   }

   catch (err) {

      writeLog(

         `Check-Out Error : ${err.message}`

      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};


// REPORT FILTER OPTIONS
const getAttendanceReportOptions = async (
   req,
   res
) => {

   try {

      const data =
         await Model.getAttendanceReportOptions();

      res.json({

         success: true,
         data

      });

   }

   catch (err) {

      writeLog(
         `Attendance Report Options Error : ${err.message}`
      );

      res.status(500).json({

         success: false,
         message: err.message

      });

   }

};


// MONTHLY REPORT
const getMonthlyAttendanceReport = async (
   req,
   res
) => {

   try {

      const {
         search = "",
         month,
         year
      } = req.query;


      if (!month || !year) {

         return res.status(400).json({

            success: false,
            message:
               "Month and year are required"

         });

      }


      const data =
         await Model.getMonthlyAttendanceReport({
            search,
            month: Number(month),
            year: Number(year)
         });


      res.json({

         success: true,
         count: data.length,
         data

      });

   }

   catch (err) {

      writeLog(
         `Monthly Attendance Report Error : ${err.message}`
      );

      res.status(500).json({

         success: false,
         message: err.message

      });

   }

};


// DETAILED REPORT
const getDetailedAttendanceReport = async (
   req,
   res
) => {

   try {

      const {
         from_date,
         to_date,
         search = "",
         department = "",
         designation = ""
      } = req.query;


      if (!from_date || !to_date) {

         return res.status(400).json({

            success: false,
            message:
               "From date and to date are required"

         });

      }


      const data =
         await Model.getDetailedAttendanceReport({
            from_date,
            to_date,
            search,
            department,
            designation
         });


      res.json({

         success: true,
         count: data.length,
         data

      });

   }

   catch (err) {

      writeLog(
         `Detailed Attendance Report Error : ${err.message}`
      );

      res.status(500).json({

         success: false,
         message: err.message

      });

   }

};




module.exports = {

   checkIn,

   checkOut,

   getTodayAttendance,

   getFaceEmployees,

   selfAttendance,

   getAttendanceReportOptions,

   getMonthlyAttendanceReport,

   getDetailedAttendanceReport

};
