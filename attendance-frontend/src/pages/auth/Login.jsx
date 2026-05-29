import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../../api/axios";

import TextInput from
"../../components/inputs/TextInput";

import PrimaryButton from
"../../components/buttons/PrimaryButton";


function Login() {

   const navigate = useNavigate();


   const [formData, setFormData] =

      useState({

         email: "",

         password: ""

      });


   const [loading, setLoading] =

      useState(false);




   // HANDLE CHANGE
   const handleChange = (e) => {

      setFormData({

         ...formData,

         [e.target.name]:
            e.target.value

      });

   };




   // HANDLE LOGIN
   const handleLogin = async (e) => {

      e.preventDefault();


      try {

         setLoading(true);


         const response =
            await API.post(

               "/auth/login",

               formData

            );


         // SAVE TOKEN
         localStorage.setItem(

            "token",

            response.data.token

         );


         // SAVE EMPLOYEE
         localStorage.setItem(

            "employee",

            JSON.stringify(
               response.data.employee
            )

         );


         // REDIRECT
         navigate("/dashboard");

      }

      catch (err) {

         alert(

            err.response?.data?.message ||

            "Login Failed"

         );

      }

      finally {

         setLoading(false);

      }

   };




   return (

      <div className="h-screen flex items-center justify-center bg-gray-100">

         <form

            onSubmit={handleLogin}

            className="bg-white p-8 rounded-2xl shadow-lg w-[400px]"

         >

            <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">

               Employee Login

            </h1>


            <div className="space-y-4">

               <TextInput

                  label="Email"

                  type="email"

                  name="email"

                  placeholder="Enter email"

                  value={formData.email}

                  onChange={handleChange}

               />


               <TextInput

                  label="Password"

                  type="password"

                  name="password"

                  placeholder="Enter password"

                  value={formData.password}

                  onChange={handleChange}

               />


               <PrimaryButton

                  title={

                     loading

                     ? "Loading..."

                     : "Login"

                  }

                  type="submit"

                  className="w-full"

               />

            </div>

         </form>

      </div>

   );

}


export default Login;