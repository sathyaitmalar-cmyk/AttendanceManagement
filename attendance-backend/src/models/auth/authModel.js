const db = require("../../config/db");


// FIND EMPLOYEE BY EMAIL
const findEmployeeByEmail = async (email) => {

   const [rows] = await db.query(

      `SELECT
         employees.*,
         roles.role_name

       FROM employees

       LEFT JOIN roles
       ON roles.id = employees.role_id

       WHERE employees.email = ?`,

      [email]

   );

   return rows[0];

};



// GET ROLE MENUS
const getRoleMenus = async (role_id) => {

   const [rows] = await db.query(

      `SELECT

         menus.id,
         menus.menu_name,
         menus.path,
         menus.icon

       FROM role_menus

       LEFT JOIN menus
       ON menus.id = role_menus.menu_id

       WHERE role_menus.role_id = ?

       AND menus.status = 'Y'
      `,

      [role_id]

   );

   return rows;

};



// UPDATE BEARER TOKEN
const updateBearerToken = async (
   employee_id,
   token
) => {

   await db.query(

      `UPDATE employees
       SET bearer_token = ?
       WHERE id = ?`,

      [token, employee_id]

   );

};



// UPDATE LAST LOGIN
const updateLastLogin = async (
   employee_id
) => {

   await db.query(

      `UPDATE employees
       SET last_login = NOW()
       WHERE id = ?`,

      [employee_id]

   );

};



module.exports = {

   findEmployeeByEmail,

   getRoleMenus,

   updateBearerToken,

   updateLastLogin

};