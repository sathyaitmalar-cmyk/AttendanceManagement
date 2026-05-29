import { useEffect, useState } from "react";

import {
   Link,
   useNavigate,
   useParams
} from "react-router-dom";

import API from "../../api/axios";

import TextInput from "../../components/inputs/TextInput";
import AppButton from "../../components/buttons/AppButton";
import Toast from "../../components/toasts/Toast";
import PageHeader from "../../components/layout/PageHeader";
import SurfaceCard from "../../components/cards/SurfaceCard";

import {
   validateEmail,
   validateEmployeeFields,
   validateImageFile,
   validateMobile
} from "../../utils/validators";


const initialFormData = {

   emp_code: "",
   name: "",
   email: "",
   mobile: "",
   department: "",
   designation: "",
   role_id: "",
   status: "Y",
   profile_image: null

};


function EditEmployee() {

   const { id } = useParams();
   const navigate = useNavigate();

   const [formData, setFormData] =
      useState(initialFormData);

   const [errors, setErrors] =
      useState({});

   const [toast, setToast] = useState({

      show: false,
      message: "",
      type: "success"

   });

   const [isFetching, setIsFetching] =
      useState(true);

   const [isSubmitting, setIsSubmitting] =
      useState(false);

   const [imagePreview, setImagePreview] =
      useState("");


   const showToast = (
      message,
      type = "success"
   ) => {

      setToast({
         show: true,
         message,
         type
      });


      window.setTimeout(() => {
         setToast((currentToast) => ({
            ...currentToast,
            show: false
         }));
      }, 2500);

   };


   useEffect(() => {

      const fetchEmployee = async () => {

         try {

            const token =
               localStorage.getItem("token");

            const response =
               await API.get(
                  `/employees/${id}`,
                  {
                     headers: {
                        Authorization: `Bearer ${token}`
                     }
                  }
               );

            const employee =
               response.data.data;


            setFormData({
               emp_code: employee.emp_code || "",
               name: employee.name || "",
               email: employee.email || "",
               mobile: employee.mobile || "",
               department: employee.department || "",
               designation: employee.designation || "",
               role_id: employee.role_id?.toString() || "",
               status: employee.status || "Y",
               profile_image: null
            });

            setImagePreview(
               employee.profile_image
                  ? `http://localhost:5001${employee.profile_image}`
                  : ""
            );

         }

         catch (err) {

            showToast(
               err.response?.data?.message ||
               "Failed to load employee details",
               "error"
            );

         }

         finally {
            setIsFetching(false);
         }

      };


      fetchEmployee();

   }, [id]);


   const handleChange = (e) => {

      const { name, value } = e.target;

      setFormData((currentForm) => ({
         ...currentForm,
         [name]: value
      }));


      let fieldError = "";

      if (name === "email" && value && !validateEmail(value)) {
         fieldError = "Invalid email format";
      }
      else if (
         name === "mobile" &&
         value &&
         !validateMobile(value)
      ) {
         fieldError = "Mobile must be 10 digits";
      }
      else {
         fieldError =
            validateEmployeeFields({
               ...formData,
               [name]: value
            })[name] || "";
      }


      setErrors((currentErrors) => ({
         ...currentErrors,
         [name]: fieldError
      }));

   };


   const handleFileChange = (e) => {

      const file = e.target.files?.[0];
      const imageError = validateImageFile(file);

      setErrors((currentErrors) => ({
         ...currentErrors,
         profile_image: imageError
      }));

      if (imageError) {
         return;
      }

      setFormData((currentForm) => ({
         ...currentForm,
         profile_image: file || null
      }));

      if (file) {
         setImagePreview(URL.createObjectURL(file));
      }

   };


   const handleSubmit = async (e) => {

      e.preventDefault();

      const nextErrors =
         validateEmployeeFields(formData);

      if (errors.profile_image) {
         nextErrors.profile_image =
            errors.profile_image;
      }

      setErrors(nextErrors);

      if (Object.keys(nextErrors).length > 0) {
         showToast(
            "Please fix the highlighted fields",
            "error"
         );
         return;
      }


      try {

         setIsSubmitting(true);

         const token =
            localStorage.getItem("token");

         const payload =
            new FormData();

         payload.append("emp_code", formData.emp_code);
         payload.append("name", formData.name);
         payload.append("email", formData.email);
         payload.append("mobile", formData.mobile);
         payload.append("department", formData.department);
         payload.append("designation", formData.designation);
         payload.append("role_id", formData.role_id);
         payload.append("status", formData.status);

         if (formData.profile_image) {
            payload.append(
               "profile_image",
               formData.profile_image
            );
         }

         await API.put(
            `/employees/${id}`,
            payload,
            {
               headers: {
                  Authorization: `Bearer ${token}`,
                  "Content-Type": "multipart/form-data"
               }
            }
         );

         showToast(
            "Employee updated successfully"
         );

         window.setTimeout(() => {
            navigate("/employees");
         }, 1200);

      }

      catch (err) {

         showToast(
            err.response?.data?.message ||
            "Failed to update employee",
            "error"
         );

      }

      finally {
         setIsSubmitting(false);
      }

   };


   const renderFieldError = (fieldName) => (
      errors[fieldName]
         ? (
            <p className="mt-2 text-sm font-medium text-rose-600">
               {errors[fieldName]}
            </p>
         )
         : null
   );


   return (

      <div className="space-y-6">
         <PageHeader
            eyebrow="Employee Profile"
            title="Edit Employee"
            description="Update core employee details, role metadata, and profile image from a polished editing workspace."
            actions={(
               <Link to="/employees">
                  <AppButton variant="secondary">
                     Back to Employees
                  </AppButton>
               </Link>
            )}
         />

         <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.45fr_0.95fr]">
            <SurfaceCard className="p-6 sm:p-8">
               {isFetching ? (
                  <div className="flex min-h-[420px] items-center justify-center text-lg font-medium text-slate-500">
                     Loading employee details...
                  </div>
               ) : (
                  <form
                     onSubmit={handleSubmit}
                     className="space-y-8"
                  >
                     <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
                           Employee Information
                        </p>
                        <h2 className="mt-3 text-2xl font-bold text-slate-900">
                           Keep records accurate and up to date
                        </h2>
                     </div>

                     <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                           <TextInput
                              label="Employee Code"
                              name="emp_code"
                              placeholder="Enter employee code"
                              value={formData.emp_code}
                              onChange={handleChange}
                           />
                           {renderFieldError("emp_code")}
                        </div>

                        <div>
                           <TextInput
                              label="Employee Name"
                              name="name"
                              placeholder="Enter employee name"
                              value={formData.name}
                              onChange={handleChange}
                           />
                           {renderFieldError("name")}
                        </div>

                        <div>
                           <TextInput
                              label="Email"
                              type="email"
                              name="email"
                              placeholder="Enter email"
                              value={formData.email}
                              onChange={handleChange}
                           />
                           {renderFieldError("email")}
                        </div>

                        <div>
                           <TextInput
                              label="Mobile"
                              name="mobile"
                              placeholder="Enter mobile number"
                              value={formData.mobile}
                              onChange={handleChange}
                           />
                           {renderFieldError("mobile")}
                        </div>

                        <div>
                           <TextInput
                              label="Department"
                              name="department"
                              placeholder="Enter department"
                              value={formData.department}
                              onChange={handleChange}
                           />
                           {renderFieldError("department")}
                        </div>

                        <div>
                           <TextInput
                              label="Designation"
                              name="designation"
                              placeholder="Enter designation"
                              value={formData.designation}
                              onChange={handleChange}
                           />
                           {renderFieldError("designation")}
                        </div>

                        <div>
                           <TextInput
                              label="Role ID"
                              name="role_id"
                              placeholder="Enter role id"
                              value={formData.role_id}
                              onChange={handleChange}
                           />
                           {renderFieldError("role_id")}
                        </div>

                        <div>
                           <label className="mb-2 block text-sm font-medium text-gray-700">
                              Status
                           </label>
                           <select
                              name="status"
                              value={formData.status}
                              onChange={handleChange}
                              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                           >
                              <option value="Y">Active</option>
                              <option value="N">Inactive</option>
                           </select>
                           {renderFieldError("status")}
                        </div>
                     </div>

                     <div className="flex flex-col gap-3 sm:flex-row">
                        <AppButton
                           type="submit"
                           variant="primary"
                           disabled={isSubmitting}
                           className="w-full sm:w-auto"
                        >
                           {isSubmitting ? "Updating..." : "Update Employee"}
                        </AppButton>
                        <Link to="/employees" className="w-full sm:w-auto">
                           <AppButton
                              variant="secondary"
                              className="w-full sm:w-auto"
                           >
                              Cancel
                           </AppButton>
                        </Link>
                     </div>
                  </form>
               )}
            </SurfaceCard>

            <div className="space-y-6">
               <SurfaceCard className="overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-slate-900 text-white">
                  <div className="p-7">
                     <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-100">
                        Profile Asset
                     </p>
                     <h2 className="mt-3 text-2xl font-bold">
                        Update profile image
                     </h2>
                     <p className="mt-3 text-sm leading-6 text-blue-50/90">
                        Replace the current photo only when needed so the profile stays familiar and recognizable.
                     </p>
                  </div>
               </SurfaceCard>

               <SurfaceCard className="p-6">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                     Profile Image
                  </label>
                  <input
                     type="file"
                     accept=".jpg,.jpeg,.png"
                     onChange={handleFileChange}
                     className="w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600 file:mr-4 file:rounded-xl file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-blue-700"
                  />
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                     Best results come from a clear, centered headshot in JPG or PNG format below 5MB.
                  </p>
                  {renderFieldError("profile_image")}

                  <div className="mt-6 rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                     <p className="mb-3 text-sm font-semibold text-slate-600">
                        Live Preview
                     </p>
                     {imagePreview ? (
                        <div className="flex h-72 items-center justify-center rounded-[20px] bg-white p-4">
                           <img
                              src={imagePreview}
                              alt="Employee preview"
                              className="h-full w-full object-contain"
                           />
                        </div>
                     ) : (
                        <div className="flex h-72 items-center justify-center rounded-[20px] border border-dashed border-slate-300 bg-white text-sm font-medium text-slate-400">
                           No profile image selected
                        </div>
                     )}
                  </div>
               </SurfaceCard>
            </div>
         </div>

         <Toast
            message={toast.message}
            type={toast.type}
            isVisible={toast.show}
         />
      </div>

   );

}


export default EditEmployee;
