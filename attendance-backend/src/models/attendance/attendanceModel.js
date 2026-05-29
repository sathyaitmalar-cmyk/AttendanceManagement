const db = require("../../config/db");




// CHECK TODAY ATTENDANCE
const checkTodayAttendance = async (
   employee_id,
   attendance_date
) => {

   const [rows] = await db.query(

      `SELECT *

       FROM attendance

       WHERE employee_id = ?
       AND attendance_date = ?`,

      [

         employee_id,

         attendance_date

      ]

   );

   return rows[0];

};




// CHECK IN
const checkIn = async (data) => {

   const [result] = await db.query(

      `INSERT INTO attendance (

         employee_id,
         attendance_date,
         status,
         check_in,
         photo_in,
         remarks,
         latitude_in,
         longitude_in

      )

      VALUES (

         ?, ?, ?, ?, ?, ?, ?, ?

      )`,

      [

         data.employee_id,

         data.attendance_date,

         data.status || "P",

         data.check_in,

         data.photo_in || null,

         data.remarks || null,

         data.latitude_in || null,

         data.longitude_in || null

      ]

   );

   return result;

};




// GET TODAY ATTENDANCE
const getTodayAttendance = async (
   attendance_date
) => {

   const [rows] = await db.query(

      `SELECT

         attendance.id,
         attendance.employee_id,
         employees.emp_code,
         employees.name,
         employees.department,
         attendance.attendance_date,
         attendance.status,
         attendance.check_in,
         attendance.check_out,
         attendance.photo_in,
         attendance.photo_out

       FROM attendance

       LEFT JOIN employees
       ON employees.id = attendance.employee_id

       WHERE attendance.attendance_date = ?

       ORDER BY attendance.id DESC`,

      [attendance_date]

   );

   return rows;

};
// GET TODAY ATTENDANCE BY EMPLOYEE
const getTodayAttendanceByEmployee =
async (

   employee_id,
   attendance_date

) => {

   const [rows] = await db.query(

      `SELECT *

       FROM attendance

       WHERE employee_id = ?
       AND attendance_date = ?`,

      [

         employee_id,

         attendance_date

      ]

   );

   return rows[0];

};




// CHECK OUT
const checkOut = async (
   id,
   data
) => {

   const [result] = await db.query(

      `UPDATE attendance SET

         check_out = ?,
         photo_out = ?,
         latitude_out = ?,
         longitude_out = ?

       WHERE id = ?`,

      [

         data.check_out,

         data.photo_out || null,

         data.latitude_out || null,

         data.longitude_out || null,

         id

      ]

   );

   return result;

};


// REPORT FILTER OPTIONS
const getAttendanceReportOptions = async () => {

   const [departments] = await db.query(

      `SELECT DISTINCT department
       FROM employees
       WHERE department IS NOT NULL
       AND department <> ''
       ORDER BY department ASC`

   );

   const [designations] = await db.query(

      `SELECT DISTINCT designation
       FROM employees
       WHERE designation IS NOT NULL
       AND designation <> ''
       ORDER BY designation ASC`

   );

   return {

      departments:
         departments.map((item) => item.department),

      designations:
         designations.map((item) => item.designation)

   };

};


// MONTHLY ATTENDANCE REPORT
const getMonthlyAttendanceReport = async ({
   search = "",
   month,
   year
}) => {

   const likeSearch =
      `%${search}%`;

   const [employees] = await db.query(

      `SELECT
         id,
         emp_code,
         name,
         department,
         designation

       FROM employees

       WHERE (
         ? = ''
         OR emp_code LIKE ?
         OR name LIKE ?
       )

       ORDER BY name ASC`,

      [
         search,
         likeSearch,
         likeSearch
      ]

   );


   if (employees.length === 0) {

      return [];

   }


   const employeeIds =
      employees.map((employee) => employee.id);

   const placeholders =
      employeeIds.map(() => "?").join(", ");

   const [attendanceRows] = await db.query(

      `SELECT
         employee_id,
         attendance_date,
         status

       FROM attendance

       WHERE MONTH(attendance_date) = ?
       AND YEAR(attendance_date) = ?
       AND employee_id IN (${placeholders})`,

      [
         month,
         year,
         ...employeeIds
      ]

   );


   const attendanceMap =
      new Map();

   attendanceRows.forEach((row) => {

      const key =
         `${row.employee_id}-${row.attendance_date.toISOString().split("T")[0]}`;

      attendanceMap.set(key, row.status);

   });


   const daysInMonth =
      new Date(year, month, 0).getDate();

   return employees.map((employee) => {

      const days = [];
      let presentCount = 0;

      for (let day = 1; day <= daysInMonth; day += 1) {

         const dateKey =
            `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

         const status =
            attendanceMap.get(
               `${employee.id}-${dateKey}`
            ) || "";


         if (
            ["P", "WFH", "HD", "L"].includes(status)
         ) {
            presentCount += 1;
         }


         days.push({
            day,
            status
         });

      }


      return {
         ...employee,
         days,
         present_count: presentCount,
         total_days: daysInMonth
      };

   });

};


// DETAILED ATTENDANCE REPORT
const getDetailedAttendanceReport = async ({
   from_date,
   to_date,
   search = "",
   department = "",
   designation = ""
}) => {

   const conditions = [
      "attendance.attendance_date BETWEEN ? AND ?"
   ];

   const params = [
      from_date,
      to_date
   ];


   if (search) {

      conditions.push(
         "(employees.emp_code LIKE ? OR employees.name LIKE ?)"
      );

      const likeSearch =
         `%${search}%`;

      params.push(
         likeSearch,
         likeSearch
      );

   }


   if (department) {

      conditions.push(
         "employees.department = ?"
      );

      params.push(department);

   }


   if (designation) {

      conditions.push(
         "employees.designation = ?"
      );

      params.push(designation);

   }


   const [rows] = await db.query(

      `SELECT
         attendance.id,
         attendance.attendance_date,
         attendance.status,
         attendance.check_in,
         attendance.photo_in,
         attendance.check_out,
         attendance.photo_out,
         attendance.latitude_in,
         attendance.longitude_in,
         attendance.latitude_out,
         attendance.longitude_out,
         employees.emp_code,
         employees.name,
         employees.department,
         employees.designation

       FROM attendance

       LEFT JOIN employees
       ON employees.id = attendance.employee_id

       WHERE ${conditions.join(" AND ")}

       ORDER BY attendance.attendance_date DESC, attendance.id DESC`,

      params

   );

   return rows;

};



module.exports = {

   checkTodayAttendance,

   checkIn,

   getTodayAttendance,

   getTodayAttendanceByEmployee,

   checkOut,

   getAttendanceReportOptions,

   getMonthlyAttendanceReport,

   getDetailedAttendanceReport

};
