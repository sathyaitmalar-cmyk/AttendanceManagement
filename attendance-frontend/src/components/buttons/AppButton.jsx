const variantClasses = {

   primary:
      "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-200",

   secondary:
      "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-200",

   success:
      "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-200",

   warning:
      "bg-amber-500 text-white hover:bg-amber-600 focus:ring-amber-200",

   danger:
      "bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-200"

};


const sizeClasses = {

   sm: "px-3.5 py-2 text-sm",
   md: "px-5 py-2.5 text-sm",
   lg: "px-6 py-3 text-base"

};


function AppButton({

   children,
   title,
   type = "button",
   onClick,
   className = "",
   disabled = false,
   variant = "primary",
   size = "md"

}) {

   return (

      <button
         type={type}
         onClick={onClick}
         disabled={disabled}
         className={`
            inline-flex items-center justify-center rounded-xl font-semibold
            transition duration-200 ease-out
            focus:outline-none focus:ring-4
            disabled:cursor-not-allowed disabled:opacity-60
            ${variantClasses[variant] || variantClasses.primary}
            ${sizeClasses[size] || sizeClasses.md}
            ${className}
         `}
      >
         {children || title}
      </button>

   );

}


export default AppButton;
