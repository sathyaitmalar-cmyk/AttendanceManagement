import {

   BrowserRouter,

   Routes,

   Route,

   Navigate

} from "react-router-dom";


import MainLayout from
"../layouts/MainLayout";

import Dashboard from
"../pages/dashboard/Dashboard";

import Employees from
"../pages/employees/Employees";

import Attendance from
"../pages/Attendance/Attendance";

import SelfAttendance from
"../pages/Attendance/SelfAttendance";

import AttendanceDetailedReport from
"../pages/Attendance/AttendanceDetailedReport";

import Login from
"../pages/auth/Login";

import ProtectedRoute from
"./ProtectedRoute";

import AddEmployee from
"../pages/employees/AddEmployee";

import EditEmployee from
"../pages/employees/EditEmployee";

import RegisterFace from
"../pages/employees/RegisterFace";



function AppRoutes() {

   return (

      <BrowserRouter>

         <Routes>


            {/* LOGIN */}

            <Route

               path="/login"

               element={<Login />}

            />

            <Route

               path="/admin"

               element={<Login />}

            />

            <Route

               path="/"

               element={<SelfAttendance />}

            />



            {/* PROTECTED ROUTES */}

            <Route

               element={

                  <ProtectedRoute>

                     <MainLayout />

                  </ProtectedRoute>

               }

            >


               <Route

                  path="dashboard"

                  element={<Dashboard />}

               />


               <Route

                  path="employees"

                  element={<Employees />}

               />
               <Route

                  path="employees/add"

                  element={<AddEmployee />}

                />

               <Route

                  path="employees/edit/:id"

                  element={<EditEmployee />}

               />

               <Route

                  path="employees/face/:id"

                  element={<RegisterFace />}

               />


               <Route

                  path="attendance"

                  element={
                     <Navigate
                        to="/attendance-report"
                     />
                  }

               />

               <Route

                  path="attendance-report"

                  element={<Attendance />}

               />

               <Route

                  path="attendance-report/detailed"

                  element={<AttendanceDetailedReport />}

               />

            </Route>

         </Routes>

      </BrowserRouter>

   );

}


export default AppRoutes;
