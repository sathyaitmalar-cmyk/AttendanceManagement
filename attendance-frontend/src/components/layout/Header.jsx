import { useNavigate } from "react-router-dom";

import PrimaryButton from
"../buttons/PrimaryButton";


function Header() {

   const navigate = useNavigate();


   const employee = JSON.parse(

      localStorage.getItem("employee")

   );




   // LOGOUT
   const handleLogout = () => {

      localStorage.removeItem("token");

      localStorage.removeItem("employee");


      navigate("/login");

   };




   return (

      <div className="bg-white shadow-sm rounded-xl p-4 flex items-center justify-between mb-5">

         <div>

            <h1 className="text-2xl font-bold text-blue-700">

               Attendance Management

            </h1>

         </div>



         <div className="flex items-center gap-4">

            <div className="text-right">

               <p className="font-semibold">

                  {employee?.name}

               </p>


               <p className="text-sm text-gray-500">

                  {employee?.email}

               </p>

            </div>


            <PrimaryButton

               title="Logout"

               onClick={handleLogout}

               className="bg-red-600 hover:bg-red-700"

            />

         </div>

      </div>

   );

}


export default Header;