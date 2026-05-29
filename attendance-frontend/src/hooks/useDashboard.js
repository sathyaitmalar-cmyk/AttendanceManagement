import { useEffect, useState } from "react";

import API from "../api/axios";


function useDashboard() {

   const [stats, setStats] = useState({
      totalEmployees: 0,
      activeEmployees: 0,
      presentToday: 0,
      absentToday: 0,
      attendanceRate: 0,
      faceRegistered: 0,
      departmentCount: 0
   });

   const [recentAttendance, setRecentAttendance] =
      useState([]);

   const [departmentSummary, setDepartmentSummary] =
      useState([]);

   const [loading, setLoading] =
      useState(true);

   const [error, setError] =
      useState("");


   const fetchDashboard = async () => {

      try {

         setLoading(true);
         setError("");

         const token =
            localStorage.getItem("token");

         const headers = {
            Authorization: `Bearer ${token}`
         };

         const [
            employeesResponse,
            attendanceResponse
         ] = await Promise.all([
            API.get("/employees", { headers }),
            API.get("/attendance/today", { headers })
         ]);

         const employees =
            employeesResponse.data.data || [];

         const attendance =
            attendanceResponse.data.data || [];

         const activeEmployees =
            employees.filter((employee) => employee.status === "Y");

         const faceRegisteredCount =
            employees.filter((employee) => employee.face_registered === "Y").length;

         const uniqueDepartments =
            new Set(
               employees
                  .map((employee) => employee.department)
                  .filter(Boolean)
            );

         const departmentMap =
            employees.reduce((accumulator, employee) => {
               const department =
                  employee.department || "Unassigned";

               accumulator[department] =
                  (accumulator[department] || 0) + 1;

               return accumulator;
            }, {});

         const sortedDepartments =
            Object.entries(departmentMap)
               .map(([department, total]) => ({
                  department,
                  total
               }))
               .sort((a, b) => b.total - a.total)
               .slice(0, 5);

         const attendanceRate =
            activeEmployees.length > 0
               ? Math.round((attendance.length / activeEmployees.length) * 100)
               : 0;

         const sortedAttendance =
            [...attendance].sort((a, b) => (
               (b.check_in || "").localeCompare(a.check_in || "")
            ));

         setStats({
            totalEmployees:
               employees.length,
            activeEmployees:
               activeEmployees.length,
            presentToday:
               attendance.length,
            absentToday:
               Math.max(activeEmployees.length - attendance.length, 0),
            attendanceRate,
            faceRegistered:
               faceRegisteredCount,
            departmentCount:
               uniqueDepartments.size
         });

         setRecentAttendance(
            sortedAttendance.slice(0, 6)
         );

         setDepartmentSummary(
            sortedDepartments
         );

      }

      catch (err) {

         console.log(err);
         setError(
            err.response?.data?.message ||
            "Failed to load dashboard data"
         );

      }

      finally {

         setLoading(false);

      }

   };


   useEffect(() => {

      fetchDashboard();

   }, []);


   return {
      stats,
      recentAttendance,
      departmentSummary,
      loading,
      error,
      refreshDashboard: fetchDashboard
   };

}


export default useDashboard;
