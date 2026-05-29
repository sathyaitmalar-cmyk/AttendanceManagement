function PageHeader({

   eyebrow,
   title,
   description,
   actions

}) {

   return (

      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
         <div className="max-w-2xl">
            {eyebrow && (
               <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-blue-600">
                  {eyebrow}
               </p>
            )}
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
               {title}
            </h1>
            {description && (
               <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
                  {description}
               </p>
            )}
         </div>

         {actions && (
            <div className="flex flex-wrap items-center gap-3">
               {actions}
            </div>
         )}
      </div>

   );

}


export default PageHeader;
