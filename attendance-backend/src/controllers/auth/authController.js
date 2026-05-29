const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const Model = require("../../models/auth/authModel");

const writeLog = require("../../config/logger");


// LOGIN
const login = async (req, res) => {

   try {

      const { email, password } = req.body;


      // VALIDATION
      if (!email || !password) {

         return res.status(400).json({

            success: false,

            message: "Email and password required"

         });

      }


      // FIND EMPLOYEE
      const employee =
         await Model.findEmployeeByEmail(email);


      // EMPLOYEE CHECK
      if (!employee) {

         writeLog(`Login failed : ${email}`);

         return res.status(404).json({

            success: false,

            message: "Employee not found"

         });

      }


      // STATUS CHECK
      if (employee.status !== "Y") {

         return res.status(403).json({

            success: false,

            message: "Employee inactive"

         });

      }


      // PASSWORD CHECK
      const isMatch =
         await bcrypt.compare(
            password,
            employee.password
         );


      if (!isMatch) {

         writeLog(
            `Invalid password : ${email}`
         );

         return res.status(401).json({

            success: false,

            message: "Invalid password"

         });

      }


      // GENERATE JWT
      const token = jwt.sign(

         {

            id: employee.id,

            role_id: employee.role_id

         },

         process.env.JWT_SECRET,

         {

            expiresIn: "1d"

         }

      );


      // UPDATE TOKEN
      await Model.updateBearerToken(
         employee.id,
         token
      );


      // UPDATE LAST LOGIN
      await Model.updateLastLogin(
         employee.id
      );


      // GET MENUS
      const menus =
         await Model.getRoleMenus(
            employee.role_id
         );


      // SUCCESS LOG
      writeLog(
         `Login success : ${employee.name}`
      );


      // RESPONSE
      res.json({

         success: true,

         message: "Login successful",

         token,

         employee: {

            id: employee.id,

            emp_code: employee.emp_code,

            name: employee.name,

            email: employee.email,

            mobile: employee.mobile,

            department:
               employee.department,

            designation:
               employee.designation,

            role_id:
               employee.role_id,

            role_name:
               employee.role_name,

            profile_image:
               employee.profile_image

         },

         menus

      });

   }

   catch (err) {

      writeLog(
         `Login error : ${err.message}`
      );

      res.status(500).json({

         success: false,

         message: err.message

      });

   }

};


module.exports = {

   login

};