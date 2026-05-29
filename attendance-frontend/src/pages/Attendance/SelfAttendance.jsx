import {
   useEffect,
   useRef,
   useState
} from "react";

import API from "../../api/axios";

import Toast from "../../components/toasts/Toast";


const API_ORIGIN = "http://localhost:5001";

const MATCH_THRESHOLD = 45;


const formatImageUrl = (path) => {

   if (!path) {
      return "";
   }

   if (path.startsWith("http")) {
      return path;
   }

   if (path.startsWith("/uploads/")) {
      return `${API_ORIGIN}${path}`;
   }

   return `${API_ORIGIN}/uploads/${path}`;

};


const loadImage = (src) => (
   new Promise((resolve, reject) => {

      const image = new Image();
      image.crossOrigin = "anonymous";
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;

   })
);


const getImageSignature = async (src) => {

   const image =
      await loadImage(src);

   const canvas =
      document.createElement("canvas");

   const size = 24;
   canvas.width = size;
   canvas.height = size;

   const context =
      canvas.getContext("2d", {
         willReadFrequently: true
      });

   context.drawImage(
      image,
      0,
      0,
      size,
      size
   );

   const pixels =
      context.getImageData(
         0,
         0,
         size,
         size
      ).data;

   const signature = [];

   for (let index = 0; index < pixels.length; index += 4) {

      signature.push(
         Math.round(
            (
               pixels[index] * 0.299 +
               pixels[index + 1] * 0.587 +
               pixels[index + 2] * 0.114
            ) / 16
         )
      );

   }

   return signature;

};


const compareSignatures = (
   first,
   second
) => {

   if (!first.length || first.length !== second.length) {
      return 0;
   }

   const totalDiff =
      first.reduce(
         (sum, value, index) => (
            sum + Math.abs(value - second[index])
         ),
         0
      );

   const maxDiff =
      first.length * 16;

   return Math.max(
      0,
      Math.round(
         (1 - totalDiff / maxDiff) * 100
      )
   );

};


const dataUrlToFile = async (
   dataUrl,
   fileName
) => {

   const response =
      await fetch(dataUrl);

   const blob =
      await response.blob();

   return new File(
      [blob],
      fileName,
      { type: "image/jpeg" }
   );

};


function SelfAttendance() {

   const videoRef = useRef(null);
   const canvasRef = useRef(null);
   const streamRef = useRef(null);

   const [employees, setEmployees] =
      useState([]);

   const [cameraOpen, setCameraOpen] =
      useState(false);

   const [capturedImage, setCapturedImage] =
      useState("");

   const [matchedEmployee, setMatchedEmployee] =
      useState(null);

   const [matchScore, setMatchScore] =
      useState(0);

   const [location, setLocation] =
      useState({
         latitude: "",
         longitude: ""
      });

   const [loading, setLoading] =
      useState(false);

   const [submitting, setSubmitting] =
      useState(false);

   const [toast, setToast] =
      useState({
         show: false,
         message: "",
         type: "success"
      });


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
      }, 2600);

   };


   const stopCamera = () => {

      streamRef.current?.getTracks().forEach((track) => {
         track.stop();
      });

      streamRef.current = null;
      setCameraOpen(false);

   };


   useEffect(() => {

      const fetchEmployees = async () => {

         try {

            const response =
               await API.get(
                  "/attendance/face-employees"
               );

            setEmployees(response.data.data || []);

         }

         catch (err) {

            showToast(
               err.response?.data?.message ||
               "Failed to load registered faces",
               "error"
            );

         }

      };


      fetchEmployees();

      return () => {
         stopCamera();
      };

   }, []);


   const getLocation = () => {

      if (!navigator.geolocation) {
         showToast(
            "Location is not supported in this browser",
            "error"
         );
         return;
      }

      navigator.geolocation.getCurrentPosition(
         (position) => {
            setLocation({
               latitude:
                  position.coords.latitude.toFixed(7),
               longitude:
                  position.coords.longitude.toFixed(7)
            });
         },
         () => {
            showToast(
               "Please allow location permission before submitting",
               "error"
            );
         },
         {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
         }
      );

   };


   const openCamera = async () => {

      try {

         setCapturedImage("");
         setMatchedEmployee(null);
         setMatchScore(0);

         const stream =
            await navigator.mediaDevices.getUserMedia({
               video: {
                  facingMode: "user",
                  width: { ideal: 900 },
                  height: { ideal: 900 }
               },
               audio: false
            });

         streamRef.current = stream;

         if (videoRef.current) {
            videoRef.current.srcObject = stream;
         }

         setCameraOpen(true);
         getLocation();

      }

      catch {

         showToast(
         "Camera permission needed for attendance",
         "error"
         );

      }

   };


   const matchAttendancePhoto = async (photo) => {

      setCapturedImage(photo);

      const capturedSignature =
         await getImageSignature(photo);

      const scoredEmployees =
         await Promise.all(
            employees.map(async (employee) => {

               try {

                  const registeredSignature =
                     await getImageSignature(
                        formatImageUrl(employee.face_image)
                     );

                  return {
                     employee,
                     score:
                        compareSignatures(
                           capturedSignature,
                           registeredSignature
                        )
                  };

               }

               catch {

                  return {
                     employee,
                     score: 0
                  };

               }

            })
         );

      const bestMatch =
         scoredEmployees.sort(
            (first, second) => second.score - first.score
         )[0];

      if (
         !bestMatch ||
         bestMatch.score < MATCH_THRESHOLD
      ) {

         setMatchedEmployee(null);
         setMatchScore(bestMatch?.score || 0);
         showToast(
            "Face not matched. Please try again.",
            "error"
         );
         return;

      }

      setMatchedEmployee(bestMatch.employee);
      setMatchScore(bestMatch.score);
      showToast(
         `${bestMatch.employee.name} verified`
      );
      stopCamera();

   };


   const capturePhoto = async () => {

      if (!videoRef.current || !canvasRef.current) {
         return;
      }

      try {

         setLoading(true);

         const video =
            videoRef.current;

         const canvas =
            canvasRef.current;

         canvas.width =
            video.videoWidth || 720;
         canvas.height =
            video.videoHeight || 720;

         const context =
            canvas.getContext("2d");

         context.drawImage(
            video,
            0,
            0,
            canvas.width,
            canvas.height
         );

         await matchAttendancePhoto(
            canvas.toDataURL(
               "image/jpeg",
               0.92
            )
         );

      }

      finally {

         setLoading(false);

      }

   };


   const handleFileChange = async (e) => {

      const file =
         e.target.files?.[0];

      if (!file) {
         return;
      }

      if (!file.type.startsWith("image/")) {
         showToast(
            "Please choose an image file",
            "error"
         );
         return;
      }

      try {

         setLoading(true);
         stopCamera();
         setMatchedEmployee(null);
         setMatchScore(0);
         getLocation();

         const reader =
            new FileReader();

         reader.onload = async () => {
            await matchAttendancePhoto(reader.result);
            setLoading(false);
         };

         reader.onerror = () => {
            setLoading(false);
            showToast(
               "Unable to read selected photo",
               "error"
            );
         };

         reader.readAsDataURL(file);

      }

      catch {

         setLoading(false);
         showToast(
            "Unable to verify selected photo",
            "error"
         );

      }

   };


   const submitAttendance = async () => {

      if (!matchedEmployee || !capturedImage) {
         showToast(
            "Capture and verify your face first",
            "error"
         );
         return;
      }

      if (!location.latitude || !location.longitude) {
         getLocation();
         showToast(
            "Fetching location. Please submit again in a moment.",
            "error"
         );
         return;
      }

      try {

         setSubmitting(true);

         const photoFile =
            await dataUrlToFile(
               capturedImage,
               `self-attendance-${Date.now()}.jpg`
            );

         const payload =
            new FormData();

         payload.append(
            "employee_id",
            matchedEmployee.id
         );
         payload.append(
            "attendance_photo",
            photoFile
         );
         payload.append(
            "latitude",
            location.latitude
         );
         payload.append(
            "longitude",
            location.longitude
         );
         payload.append(
            "match_score",
            matchScore
         );

         const response =
            await API.post(
               "/attendance/self",
               payload,
               {
                  headers: {
                     "Content-Type": "multipart/form-data"
                  }
               }
            );

         showToast(
            response.data.message ||
            "Attendance recorded successfully"
         );

         setCapturedImage("");
         setMatchedEmployee(null);
         setMatchScore(0);

      }

      catch (err) {

         showToast(
            err.response?.data?.message ||
            "Failed to submit attendance",
            "error"
         );

      }

      finally {

         setSubmitting(false);

      }

   };


   return (

      <div className="min-h-screen overflow-hidden bg-[#eef3f8] px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
         <div className="pointer-events-none fixed inset-0 opacity-80">
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-200 blur-3xl" />
            <div className="absolute right-0 top-32 h-80 w-80 rounded-full bg-amber-100 blur-3xl" />
            <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-emerald-100 blur-3xl" />
         </div>

         <main className="relative mx-auto max-w-4xl">
            <section className="rounded-[34px] bg-white/90 p-5 shadow-2xl shadow-slate-300/70 backdrop-blur sm:p-7">
               {!cameraOpen && !capturedImage && (
                  <div className="flex min-h-[520px] flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-7 text-center">
                     <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-700 text-4xl font-black text-white">
                        ID
                     </div>
                     <h2 className="mt-6 text-3xl font-black text-slate-950">
                        Employee Self Attendance
                     </h2>
                     <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
                        Take a photo from camera or choose an image file to verify employee details.
                     </p>
                     <div className="mt-8 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
                        <button
                           type="button"
                           onClick={openCamera}
                           className="rounded-2xl bg-blue-700 px-6 py-4 text-base font-black text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-800"
                        >
                           Open Camera
                        </button>

                        <label className="cursor-pointer rounded-2xl bg-slate-900 px-6 py-4 text-base font-black text-white shadow-lg shadow-slate-200 transition hover:-translate-y-0.5 hover:bg-slate-800">
                           Choose File
                           <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                           />
                        </label>
                     </div>
                  </div>
               )}

               {cameraOpen && (
                  <div className="space-y-5">
                     <div className="overflow-hidden rounded-[28px] bg-slate-950">
                        <video
                           ref={videoRef}
                           autoPlay
                           playsInline
                           muted
                           className="aspect-video w-full object-cover"
                        />
                     </div>
                     <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <button
                           type="button"
                           onClick={capturePhoto}
                           disabled={loading}
                           className="rounded-2xl bg-emerald-600 px-6 py-4 font-black text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                           {loading ? "Matching..." : "Capture & Match"}
                        </button>
                        <button
                           type="button"
                           onClick={stopCamera}
                           className="rounded-2xl bg-slate-200 px-6 py-4 font-black text-slate-800 transition hover:bg-slate-300"
                        >
                           Cancel
                        </button>
                        <label className="cursor-pointer rounded-2xl bg-slate-900 px-6 py-4 text-center font-black text-white transition hover:bg-slate-800">
                           Choose File
                           <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                           />
                        </label>
                     </div>
                  </div>
               )}

               {capturedImage && (
                  <div className="grid gap-6 xl:grid-cols-[0.82fr_1fr]">
                     <div className="space-y-4">
                        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 p-3">
                           <img
                              src={capturedImage}
                              alt="Captured attendance"
                              className="aspect-square w-full rounded-[22px] object-cover"
                           />
                        </div>
                        <button
                           type="button"
                           onClick={openCamera}
                           className="w-full rounded-2xl bg-slate-200 px-5 py-3 font-black text-slate-800 transition hover:bg-slate-300"
                        >
                           Retake Photo
                        </button>
                        <label className="block w-full cursor-pointer rounded-2xl bg-slate-900 px-5 py-3 text-center font-black text-white transition hover:bg-slate-800">
                           Choose Another File
                           <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                           />
                        </label>
                     </div>

                     <div className="rounded-[28px] border border-slate-200 bg-white p-5">
                        <h2 className="text-2xl font-black text-blue-800">
                           Employee Self Attendance
                        </h2>

                        <div className="mt-5 space-y-4">
                           <label className="block">
                              <span className="text-sm font-bold text-slate-700">
                                 Employee Code
                              </span>
                              <input
                                 readOnly
                                 value={matchedEmployee?.emp_code || ""}
                                 className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 outline-none"
                              />
                           </label>

                           <label className="block">
                              <span className="text-sm font-bold text-slate-700">
                                 Employee Name
                              </span>
                              <input
                                 readOnly
                                 value={matchedEmployee?.name || ""}
                                 className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 outline-none"
                              />
                           </label>

                           <label className="block">
                              <span className="text-sm font-bold text-slate-700">
                                 Department
                              </span>
                              <input
                                 readOnly
                                 value={matchedEmployee?.department || ""}
                                 className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 outline-none"
                              />
                           </label>

                           <label className="block">
                              <span className="text-sm font-bold text-slate-700">
                                 Designation
                              </span>
                              <input
                                 readOnly
                                 value={matchedEmployee?.designation || ""}
                                 className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 outline-none"
                              />
                           </label>

                           <button
                              type="button"
                              onClick={submitAttendance}
                              disabled={!matchedEmployee || submitting}
                              className="w-full rounded-2xl bg-blue-700 px-6 py-4 text-lg font-black text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                           >
                              {submitting ? "Submitting..." : "Submit Attendance"}
                           </button>
                        </div>
                     </div>
                  </div>
               )}

               <canvas
                  ref={canvasRef}
                  className="hidden"
               />
            </section>
         </main>

         <Toast
            message={toast.message}
            type={toast.type}
            isVisible={toast.show}
         />
      </div>

   );

}


export default SelfAttendance;
