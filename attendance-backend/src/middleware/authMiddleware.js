const jwt = require("jsonwebtoken");

const db = require("../config/db");


// AUTH MIDDLEWARE
const authMiddleware = async (
   req,
   res,
   next
) => {

   try {

      // GET HEADER
      const authHeader =
         req.headers.authorization;


      // TOKEN CHECK
      if (!authHeader) {

         return res.status(401).json({

            success: false,

            message:
               "Authorization token required"

         });

      }


      // REMOVE BEARER
      const token =
         authHeader.split(" ")[1];


      // VERIFY JWT
      const decoded = jwt.verify(

         token,

         process.env.JWT_SECRET

      );


      // CHECK TOKEN IN DB
      const [rows] = await db.query(

         `SELECT *
          FROM employees
          WHERE id = ?
          AND bearer_token = ?`,

         [decoded.id, token]

      );


      // INVALID TOKEN
      if (rows.length === 0) {

         return res.status(401).json({

            success: false,

            message:
               "Session expired"

         });

      }


      // STORE USER DATA
      req.user = rows[0];


      next();

   }

   catch (err) {

      return res.status(401).json({

         success: false,

         message:
            "Invalid token"

      });

   }

};


module.exports = authMiddleware;