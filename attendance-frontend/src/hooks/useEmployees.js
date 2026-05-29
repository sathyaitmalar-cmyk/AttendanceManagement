import { useEffect, useState } from "react";

import API from "../api/axios";



function useEmployees() {

   const [employees, setEmployees] =

      useState([]);




   // FETCH EMPLOYEES
   const fetchEmployees = async () => {

      try {

         const token =
            localStorage.getItem("token");


         const response =
            await API.get(

               "/employees",

               {

                  headers: {

                     Authorization:
                        `Bearer ${token}`

                  }

               }

            );


         setEmployees(

            response.data.data

         );

      }

      catch (err) {

         console.log(err);

      }

   };




   // DELETE EMPLOYEE
   const deleteEmployee = async (id) => {

      try {

         const token =
            localStorage.getItem("token");


         await API.delete(

            `/employees/${id}`,

            {

               headers: {

                  Authorization:
                     `Bearer ${token}`

               }

            }

         );


         // REFRESH TABLE
         fetchEmployees();

      }

      catch (err) {

         console.log(err);

      }

   };




   useEffect(() => {

      fetchEmployees();

   }, []);




   return {

      employees,

      fetchEmployees,

      deleteEmployee

   };

}


export default useEmployees;