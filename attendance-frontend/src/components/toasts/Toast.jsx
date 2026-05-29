function Toast({

   message,

   type = "success",

   isVisible

}) {

   if (!isVisible) return null;


   return (

      <div className="fixed right-5 top-5 z-50 w-[calc(100%-2.5rem)] max-w-sm">

         <div

            className={`

               rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur
               transition-all duration-300

               ${

                  type === "success"

                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"

                  : "border-rose-200 bg-rose-50 text-rose-800"

               }

            `}

         >

            <p className="text-xs font-bold uppercase tracking-[0.18em]">
               {type === "success" ? "Success" : "Error"}
            </p>
            <p className="mt-1 text-sm font-medium leading-6">
               {message}
            </p>

         </div>

      </div>

   );

}


export default Toast;
