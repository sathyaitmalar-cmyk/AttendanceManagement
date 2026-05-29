import AppButton from "../buttons/AppButton";


function EmployeeDetailsModal({

   isOpen,
   employee,
   isLoading,
   onClose

}) {

   if (!isOpen) return null;


   const imageUrl = employee?.profile_image
      ? `http://localhost:5001${employee.profile_image}`
      : "";

   const detailItems = [
      {
         label: "Employee Code",
         value: employee?.emp_code || "-"
      },
      {
         label: "Name",
         value: employee?.name || "-"
      },
      {
         label: "Email",
         value: employee?.email || "-"
      },
      {
         label: "Mobile",
         value: employee?.mobile || "-"
      },
      {
         label: "Department",
         value: employee?.department || "-"
      },
      {
         label: "Designation",
         value: employee?.designation || "-"
      },
      {
         label: "Role",
         value: employee?.role_name || employee?.role_id || "-"
      },
      {
         label: "Status",
         value: employee?.status === "Y"
            ? "Active"
            : employee?.status === "N"
               ? "Inactive"
               : "-"
      }
   ];


   return (

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
         <div className="w-full max-w-4xl overflow-hidden rounded-[30px] border border-white/30 bg-white shadow-2xl shadow-slate-950/20">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-5 sm:px-8">
               <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-blue-600">
                     Employee View
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                     Employee Details
                  </h2>
               </div>

               <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:text-slate-700"
               >
                  <span className="sr-only">
                     Close
                  </span>
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     strokeWidth="1.8"
                     className="h-5 w-5"
                  >
                     <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
               </button>
            </div>

            {isLoading ? (
               <div className="flex min-h-[360px] items-center justify-center p-8 text-lg font-medium text-slate-500">
                  Loading employee details...
               </div>
            ) : (
               <div className="grid grid-cols-1 gap-0 lg:grid-cols-[0.95fr_1.05fr]">
                  <div className="border-b border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-700 p-6 text-white lg:border-b-0 lg:border-r">
                     <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-100">
                        Profile Preview
                     </p>
                     <div className="mt-5 rounded-[24px] border border-white/10 bg-white/5 p-4">
                        {imageUrl ? (
                           <div className="flex h-[320px] items-center justify-center rounded-[20px] bg-slate-950/30 p-4">
                              <img
                                 src={imageUrl}
                                 alt={employee?.name || "Employee"}
                                 className="h-full w-full object-contain"
                              />
                           </div>
                        ) : (
                           <div className="flex h-[320px] items-center justify-center rounded-[20px] border border-dashed border-white/20 bg-white/5 text-sm font-medium text-blue-100">
                              No profile image available
                           </div>
                        )}
                     </div>
                  </div>

                  <div className="p-6 sm:p-8">
                     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {detailItems.map((item) => (
                           <div
                              key={item.label}
                              className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                           >
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                                 {item.label}
                              </p>
                              <p className="mt-2 text-sm font-semibold text-slate-900 sm:text-base">
                                 {item.value}
                              </p>
                           </div>
                        ))}
                     </div>

                     <div className="mt-6 flex justify-end">
                        <AppButton
                           variant="secondary"
                           onClick={onClose}
                        >
                           Close
                        </AppButton>
                     </div>
                  </div>
               </div>
            )}
         </div>
      </div>

   );

}


export default EmployeeDetailsModal;
