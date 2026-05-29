import AppButton from "../buttons/AppButton";


function ConfirmModal({

   isOpen,

   title,

   message,

   onConfirm,

   onCancel,

   confirmText = "Confirm",

   cancelText = "Cancel"

}) {

   if (!isOpen) return null;


   return (

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm">

         <div className="w-full max-w-md rounded-[28px] border border-white/40 bg-white p-6 shadow-2xl shadow-slate-950/20 sm:p-7">

            <div className="mb-4 inline-flex rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
               Action Required
            </div>

            <h2 className="mb-3 text-2xl font-bold text-slate-900">

               {title}

            </h2>


            <p className="mb-7 text-sm leading-6 text-slate-600">

               {message}

            </p>



            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

               <AppButton
                  onClick={onCancel}
                  variant="secondary"
                  className="w-full sm:w-auto"
               >
                  {cancelText}
               </AppButton>


               <AppButton
                  onClick={onConfirm}
                  variant="danger"
                  className="w-full sm:w-auto"
               >
                  {confirmText}
               </AppButton>

            </div>

         </div>

      </div>

   );

}


export default ConfirmModal;
