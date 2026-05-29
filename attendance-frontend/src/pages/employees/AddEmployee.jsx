import { useState } from "react";

import {
   Link,
   useNavigate
} from "react-router-dom";

import API from "../../api/axios";

import TextInput from
"../../components/inputs/TextInput";

import PrimaryButton from
"../../components/buttons/PrimaryButton";

import AppButton from
"../../components/buttons/AppButton";

import PageHeader from
"../../components/layout/PageHeader";

import Toast from
"../../components/toasts/Toast";

import {

   validateEmail,

   validateMobile,

   validatePassword,

   isRequired

}

from "../../utils/validators";



function AddEmployee() {

   const navigate = useNavigate();



   // TOAST STATE
   const [toast, setToast] =

      useState({

         show: false,

         message: "",

         type: "success"

      });



   // ERROR STATE
   const [errors, setErrors] =

      useState({});



   // FORM STATE
   const [formData, setFormData] =

      useState({

         emp_code: "",

         name: "",

         email: "",

         mobile: "",

         password: "",

         department: "",

         designation: "",

         role_id: "",

         status: "Y",

         profile_image: null

      });




   // HANDLE CHANGE + RUNTIME VALIDATION
   const handleChange = (e) => {

      const {

         name,

         value

      } = e.target;



      setFormData({

         ...formData,

         [name]: value

      });




      // VALIDATION
      let error = "";



      // REQUIRED
      if (

         value.trim() === ""

      ) {

         error = `${name} is required`;

      }



      // EMAIL VALIDATION
      if (

         name === "email" &&

         value !== "" &&

         !validateEmail(value)

      ) {

         error = "Invalid email format";

      }



      // MOBILE VALIDATION
      if (

         name === "mobile" &&

         value !== "" &&

         !validateMobile(value)

      ) {

         error =

            "Mobile must be 10 digits";

      }



      // PASSWORD VALIDATION
      if (

         name === "password" &&

         value !== "" &&

         !validatePassword(value)

      ) {

         error =

            "Password minimum 6 characters";

      }



      setErrors({

         ...errors,

         [name]: error

      });

   };




   // HANDLE FILE CHANGE
   const handleFileChange = (e) => {

      setFormData({

         ...formData,

         profile_image:
            e.target.files[0]

      });

   };




   // SUBMIT
   const handleSubmit = async (e) => {

      e.preventDefault();




      // REQUIRED CHECK
      if (

         !isRequired(formData.emp_code) ||

         !isRequired(formData.name) ||

         !isRequired(formData.email) ||

         !isRequired(formData.mobile) ||

         !isRequired(formData.password)

      ) {

         return setToast({

            show: true,

            message:
               "All required fields must be filled",

            type: "error"

         });

      }




      // EMAIL CHECK
      if (

         !validateEmail(formData.email)

      ) {

         return setToast({

            show: true,

            message:
               "Invalid email format",

            type: "error"

         });

      }




      // MOBILE CHECK
      if (

         !validateMobile(formData.mobile)

      ) {

         return setToast({

            show: true,

            message:
               "Mobile must be 10 digits",

            type: "error"

         });

      }




      // PASSWORD CHECK
      if (

         !validatePassword(formData.password)

      ) {

         return setToast({

            show: true,

            message:
               "Password minimum 6 characters",

            type: "error"

         });

      }




      try {

         const token =
            localStorage.getItem("token");



         // FORM DATA
         const employeeData =
            new FormData();



         Object.keys(formData).forEach(

            (key) => {

               employeeData.append(

                  key,

                  formData[key]

               );

            }

         );



         // API CALL
         await API.post(

            "/employees",

            employeeData,

            {

               headers: {

                  Authorization:
                     `Bearer ${token}`,

                  "Content-Type":
                     "multipart/form-data"

               }

            }

         );




         // SUCCESS TOAST
         setToast({

            show: true,

            message:
               "Employee Added Successfully",

            type: "success"

         });




         setTimeout(() => {

            navigate("/employees");

         }, 1500);

      }

      catch (err) {

         setToast({

            show: true,

            message:

               err.response?.data?.message ||

               "Failed",

            type: "error"

         });

      }

   };




   return (

      <div>

         <PageHeader
            eyebrow="Employee Directory"
            title="Add Employee"
            description="Create a new employee profile and fill in the required details."
            actions={(
               <Link to="/employees">
                  <AppButton variant="secondary">
                     Back to Employees
                  </AppButton>
               </Link>
            )}
         />



         <form

            onSubmit={handleSubmit}

            className="bg-white p-8 rounded-2xl shadow-md"

         >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

               {/* EMP CODE */}

               <div>

                  <TextInput

                     label="Employee Code"

                     name="emp_code"

                     placeholder="Enter employee code"

                     value={formData.emp_code}

                     onChange={handleChange}

                  />


                  {

                     errors.emp_code && (

                        <p className="text-red-600 text-sm mt-1">

                           {errors.emp_code}

                        </p>

                     )

                  }

               </div>



               {/* NAME */}

               <div>

                  <TextInput

                     label="Employee Name"

                     name="name"

                     placeholder="Enter employee name"

                     value={formData.name}

                     onChange={handleChange}

                  />


                  {

                     errors.name && (

                        <p className="text-red-600 text-sm mt-1">

                           {errors.name}

                        </p>

                     )

                  }

               </div>



               {/* EMAIL */}

               <div>

                  <TextInput

                     label="Email"

                     type="email"

                     name="email"

                     placeholder="Enter email"

                     value={formData.email}

                     onChange={handleChange}

                  />


                  {

                     errors.email && (

                        <p className="text-red-600 text-sm mt-1">

                           {errors.email}

                        </p>

                     )

                  }

               </div>



               {/* MOBILE */}

               <div>

                  <TextInput

                     label="Mobile"

                     name="mobile"

                     placeholder="Enter mobile number"

                     value={formData.mobile}

                     onChange={handleChange}

                  />


                  {

                     errors.mobile && (

                        <p className="text-red-600 text-sm mt-1">

                           {errors.mobile}

                        </p>

                     )

                  }

               </div>



               {/* PASSWORD */}

               <div>

                  <TextInput

                     label="Password"

                     type="password"

                     name="password"

                     placeholder="Enter password"

                     value={formData.password}

                     onChange={handleChange}

                  />


                  {

                     errors.password && (

                        <p className="text-red-600 text-sm mt-1">

                           {errors.password}

                        </p>

                     )

                  }

               </div>



               {/* DEPARTMENT */}

               <TextInput

                  label="Department"

                  name="department"

                  placeholder="Enter department"

                  value={formData.department}

                  onChange={handleChange}

               />



               {/* DESIGNATION */}

               <TextInput

                  label="Designation"

                  name="designation"

                  placeholder="Enter designation"

                  value={formData.designation}

                  onChange={handleChange}

               />



               {/* ROLE ID */}

               <TextInput

                  label="Role ID"

                  name="role_id"

                  placeholder="Enter role id"

                  value={formData.role_id}

                  onChange={handleChange}

               />



               {/* PROFILE IMAGE */}

               <div>

                  <label className="block mb-2 text-sm font-medium text-gray-700">

                     Profile Image

                  </label>


                  <input

                     type="file"

                     onChange={handleFileChange}

                     className="w-full border border-gray-300 rounded-lg px-4 py-2"

                  />

               </div>



               {/* STATUS */}

               <div>

                  <label className="block mb-2 text-sm font-medium text-gray-700">

                     Status

                  </label>


                  <select

                     name="status"

                     value={formData.status}

                     onChange={handleChange}

                     className="w-full border border-gray-300 rounded-lg px-4 py-2"

                  >

                     <option value="Y">

                        Active

                     </option>


                     <option value="N">

                        Inactive

                     </option>

                  </select>

               </div>

            </div>



            {/* BUTTON */}

            <div className="mt-6">

               <PrimaryButton

                  title="Add Employee"

                  type="submit"

               />

            </div>

         </form>



         {/* TOAST */}

         <Toast

            message={toast.message}

            type={toast.type}

            isVisible={toast.show}

         />

      </div>

   );

}



export default AddEmployee;
