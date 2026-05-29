const db = require("../../config/db");


// ADD EMPLOYEE
const addEmployee = async (data) => {

   const [result] = await db.query(

      `INSERT INTO employees (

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
         status,
         face_registered

      )

      VALUES (

         ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?

      )`,

      [

         data.emp_code,

         data.name,

         data.email,

         data.mobile,

         data.password,

         data.department,

         data.designation,

         data.role_id,

         data.face_image || null,

         data.profile_image || null,

         data.status || "Y",

         data.face_registered || "N"

      ]

   );

   return result;

};




// GET ALL EMPLOYEES
const getAllEmployees = async () => {

   const [rows] = await db.query(

      `SELECT

         employees.id,
         employees.emp_code,
         employees.name,
         employees.email,
         employees.mobile,
         employees.department,
         employees.designation,
         employees.profile_image,
         employees.status,
         roles.role_name

       FROM employees

       LEFT JOIN roles
       ON roles.id = employees.role_id

       ORDER BY employees.id DESC`

   );

   return rows;

};


// GET SINGLE EMPLOYEE
const getEmployeeById = async (id) => {

   const [rows] = await db.query(

      `SELECT

         employees.id,
         employees.emp_code,
         employees.name,
         employees.email,
         employees.mobile,
         employees.department,
         employees.designation,
         employees.role_id,
         employees.profile_image,
         employees.face_image,
         employees.status,
         employees.face_registered,
         roles.role_name

       FROM employees

       LEFT JOIN roles
       ON roles.id = employees.role_id

       WHERE employees.id = ?`,

      [id]

   );

   return rows[0];

};


// GET FACE REGISTERED EMPLOYEES
const getFaceRegisteredEmployees = async () => {

   const [rows] = await db.query(

      `SELECT

         id,
         emp_code,
         name,
         department,
         designation,
         face_image

       FROM employees

       WHERE status = 'Y'
       AND face_registered = 'Y'
       AND face_image IS NOT NULL
       AND face_image <> ''

       ORDER BY name ASC`

   );

   return rows;

};




// UPDATE EMPLOYEE
const updateEmployee = async (
   id,
   data
) => {

   const [result] = await db.query(

      `UPDATE employees SET

         emp_code = ?,
         name = ?,
         email = ?,
         mobile = ?,
         department = ?,
         designation = ?,
         role_id = ?,
         profile_image = COALESCE(?, profile_image),
         status = ?

       WHERE id = ?`,

      [

         data.emp_code,

         data.name,

         data.email,

         data.mobile,

         data.department,

         data.designation,

         data.role_id,

         data.profile_image ?? null,

         data.status,

         id

      ]

   );

   return result;

};




// DELETE EMPLOYEE
const deleteEmployee = async (
   id
) => {

   const [result] = await db.query(

      `DELETE FROM employees
       WHERE id = ?`,

      [id]

   );

   return result;

};
// REGISTER FACE
const registerFace = async (
   id,
   face_image
) => {

   const [result] = await db.query(

      `UPDATE employees SET

         face_image = ?,
         face_registered = 'Y'

       WHERE id = ?`,

      [

         face_image,

         id

      ]

   );

   return result;

};


module.exports = {

   addEmployee,

   getAllEmployees,

   getEmployeeById,

   getFaceRegisteredEmployees,

   updateEmployee,

   deleteEmployee,

   registerFace

};
