const bcrypt = require("bcryptjs");

const Model = require("../../models/employee/employeeModel");

const writeLog = require("../../config/logger");



// ADD EMPLOYEE
const addEmployee = async (req, res) => {

   try {

      const {

         emp_code,
         name,
         email,
         mobile,
         password,
         department,
         designation,
         role_id,
         face_image,
         profile_image,
         status

      } = req.body;


      // VALIDATION
      if (

         !emp_code ||
         !name ||
         !mobile ||
         !password

      ) {

         return res.status(400).json({

            success: false,

            message:
               "Required fields missing"

         });

      }


      // HASH PASSWORD
      const hashedPassword =
         await bcrypt.hash(password, 10);


      // ADD EMPLOYEE
      const result =
         await Model.addEmployee({

            emp_code,

            name,

            email,

            mobile,

            password: hashedPassword,

            department,

            designation,

            role_id,

            face_image,

            profile_image,

            status

         });


      // LOG
      writeLog(
         `Employee added : ${name}`
      );


      // RESPONSE
      res.status(201).json({

         success: true,

         message:
            "Employee added successfully",

         employee_id:
            result.insertId

      });

   }

   catch (err) {

      writeLog(
         `Add Employee Error : ${err.message}`
      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};




// GET ALL EMPLOYEES
const getAllEmployees = async (
   req,
   res
) => {

   try {

      const data =
         await Model.getAllEmployees();


      res.json({

         success: true,

         count: data.length,

         data

      });

   }

   catch (err) {

      writeLog(
         `Get Employees Error : ${err.message}`
      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};


// GET SINGLE EMPLOYEE
const getEmployeeById = async (
   req,
   res
) => {

   try {

      const { id } = req.params;


      const data =
         await Model.getEmployeeById(id);


      if (!data) {

         return res.status(404).json({

            success: false,

            message:
               "Employee not found"

         });

      }


      res.json({

         success: true,

         data

      });

   }

   catch (err) {

      writeLog(
         `Get Employee Error : ${err.message}`
      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};




// UPDATE EMPLOYEE
const updateEmployee = async (
   req,
   res
) => {

   try {

      const { id } = req.params;


      const {

         emp_code,
         name,
         email,
         mobile,
         department,
         designation,
         role_id,
         status

      } = req.body;


      const profile_image =
         req.file
            ? `/uploads/${req.file.filename}`
            : undefined;


      // VALIDATION
      if (

         !emp_code ||
         !name ||
         !mobile

      ) {

         return res.status(400).json({

            success: false,

            message:
               "Required fields missing"

         });

      }


      // UPDATE EMPLOYEE
      await Model.updateEmployee(

         id,

         {

            emp_code,

            name,

            email,

            mobile,

            department,

            designation,

            role_id,

            profile_image,

            status

         }

      );


      // LOG
      writeLog(
         `Employee updated : ${id}`
      );


      // RESPONSE
      res.json({

         success: true,

         message:
            "Employee updated successfully"

      });

   }

   catch (err) {

      writeLog(
         `Update Employee Error : ${err.message}`
      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};




// DELETE EMPLOYEE
const deleteEmployee = async (
   req,
   res
) => {

   try {

      const { id } = req.params;


      // DELETE EMPLOYEE
      await Model.deleteEmployee(id);


      // LOG
      writeLog(
         `Employee deleted : ${id}`
      );


      // RESPONSE
      res.json({

         success: true,

         message:
            "Employee deleted successfully"

      });

   }

   catch (err) {

      writeLog(
         `Delete Employee Error : ${err.message}`
      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};
// REGISTER FACE
const registerFace = async (
   req,
   res
) => {

   try {

      const { id } = req.params;


      // CHECK FILE
      if (!req.file) {

         return res.status(400).json({

            success: false,

            message:
               "Face image required"

         });

      }


      // IMAGE PATH
      const face_image =

         `/uploads/${req.file.filename}`;


      // UPDATE FACE
      await Model.registerFace(

         id,

         face_image

      );


      // LOG
      writeLog(

         `Face Registered : ${id}`

      );


      // RESPONSE
      res.json({

         success: true,

         message:
            "Face registered successfully",

         face_image

      });

   }

   catch (err) {

      writeLog(

         `Face Register Error : ${err.message}`

      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};




module.exports = {

   addEmployee,

   getAllEmployees,

   getEmployeeById,

   updateEmployee,

   deleteEmployee,

   registerFace

};
