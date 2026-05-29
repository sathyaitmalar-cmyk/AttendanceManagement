import { useEffect, useState } from "react";

import {
   Link,
   useNavigate,
   useParams
} from "react-router-dom";

import API from "../../api/axios";

import AppButton from "../../components/buttons/AppButton";
import Toast from "../../components/toasts/Toast";
import PageHeader from "../../components/layout/PageHeader";
import SurfaceCard from "../../components/cards/SurfaceCard";

import { validateImageFile } from "../../utils/validators";


function RegisterFace() {

   const { id } = useParams();
   const navigate = useNavigate();

   const [employee, setEmployee] =
      useState(null);

   const [faceImage, setFaceImage] =
      useState(null);

   const [preview, setPreview] =
      useState("");

   const [error, setError] =
      useState("");

   const [toast, setToast] = useState({
      show: false,
      message: "",
      type: "success"
   });

   const [isFetching, setIsFetching] =
      useState(true);

   const [isSubmitting, setIsSubmitting] =
      useState(false);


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

            setEmployee(response.data.data);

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


   const handleFileChange = (e) => {

      const file = e.target.files?.[0];
      const imageError = validateImageFile(file);

      setError(imageError);

      if (imageError) {
         setFaceImage(null);
         setPreview("");
         return;
      }

      setFaceImage(file || null);
      setPreview(file ? URL.createObjectURL(file) : "");

   };


   const handleSubmit = async (e) => {

      e.preventDefault();

      if (!faceImage) {
         const message =
            "Please upload a face image";
         setError(message);
         showToast(message, "error");
         return;
      }


      try {

         setIsSubmitting(true);

         const token =
            localStorage.getItem("token");

         const payload =
            new FormData();

         payload.append("face_image", faceImage);

         await API.post(
            `/employees/${id}/register-face`,
            payload,
            {
               headers: {
                  Authorization: `Bearer ${token}`,
                  "Content-Type": "multipart/form-data"
               }
            }
         );

         showToast(
            "Face registered successfully"
         );

         window.setTimeout(() => {
            navigate("/employees");
         }, 1200);

      }

      catch (err) {

         showToast(
            err.response?.data?.message ||
            "Failed to register face",
            "error"
         );

      }

      finally {
         setIsSubmitting(false);
      }

   };


   return (

      <div className="space-y-6">
         <PageHeader
            eyebrow="Face Recognition"
            title="Register Face"
            description="Capture a clean employee face image so recognition stays reliable during attendance verification."
            actions={(
               <Link to="/employees">
                  <AppButton variant="secondary">
                     Back to Employees
                  </AppButton>
               </Link>
            )}
         />

         <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.95fr_1.25fr]">
            <div className="space-y-6">
               <SurfaceCard className="overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-600 to-slate-900 text-white">
                  <div className="p-7">
                     <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-100">
                        Registration Guide
                     </p>
                     <h2 className="mt-3 text-2xl font-bold">
                        Prepare a sharp face image
                     </h2>
                     <p className="mt-3 text-sm leading-6 text-emerald-50/90">
                        Use a forward-facing image with good lighting and a clean background for better matching accuracy.
                     </p>
                  </div>
               </SurfaceCard>

               <SurfaceCard className="p-6">
                  {isFetching ? (
                     <div className="flex min-h-[220px] items-center justify-center text-lg font-medium text-slate-500">
                        Loading employee details...
                     </div>
                  ) : (
                     <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                           Employee Details
                        </p>
                        <h3 className="mt-3 text-2xl font-bold text-slate-900">
                           {employee?.name || "Employee"}
                        </h3>
                        <div className="mt-6 space-y-3 text-sm text-slate-600">
                           <p>Employee Code: {employee?.emp_code || "-"}</p>
                           <p>Department: {employee?.department || "-"}</p>
                           <p>Designation: {employee?.designation || "-"}</p>
                           <p>Status: {employee?.status === "Y" ? "Active" : "Inactive"}</p>
                        </div>
                     </div>
                  )}
               </SurfaceCard>
            </div>

            <SurfaceCard className="p-6 sm:p-8">
               <form
                  onSubmit={handleSubmit}
                  className="space-y-7"
               >
                  <div>
                     <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600">
                        Upload Face Image
                     </p>
                     <h2 className="mt-3 text-2xl font-bold text-slate-900">
                        Review before submitting
                     </h2>
                     <p className="mt-2 text-sm leading-6 text-slate-500">
                        Preview the image here and submit only when the face is clearly visible.
                     </p>
                  </div>

                  <div>
                     <label className="mb-2 block text-sm font-medium text-gray-700">
                        Face Image
                     </label>
                     <input
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        onChange={handleFileChange}
                        className="w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600 file:mr-4 file:rounded-xl file:border-0 file:bg-emerald-600 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-emerald-700"
                     />
                     {error && (
                        <p className="mt-2 text-sm font-medium text-rose-600">
                           {error}
                        </p>
                     )}
                  </div>

                  <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                     <p className="mb-3 text-sm font-semibold text-slate-600">
                        Preview
                     </p>
                     {preview ? (
                        <div className="flex h-80 items-center justify-center rounded-[20px] bg-white p-4">
                           <img
                              src={preview}
                              alt="Face preview"
                              className="h-full w-full object-contain"
                           />
                        </div>
                     ) : (
                        <div className="flex h-80 items-center justify-center rounded-[20px] border border-dashed border-slate-300 bg-white text-sm font-medium text-slate-400">
                           Face preview will appear here
                        </div>
                     )}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                     <AppButton
                        type="submit"
                        variant="success"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto"
                     >
                        {isSubmitting ? "Uploading..." : "Register Face"}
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
            </SurfaceCard>
         </div>

         <Toast
            message={toast.message}
            type={toast.type}
            isVisible={toast.show}
         />
      </div>

   );

}


export default RegisterFace;
