function Pagination({

   currentPage,
   totalPages,
   onPageChange

}) {

   if (totalPages <= 1) {

      return null;

   }


   const pages = [];

   for (let page = 1; page <= totalPages; page += 1) {
      pages.push(page);
   }


   return (

      <div className="flex flex-col gap-3 border-t border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
         <p className="text-sm text-slate-500">
            Page {currentPage} of {totalPages}
         </p>

         <div className="flex flex-wrap items-center gap-2">
            <button
               type="button"
               onClick={() => {
                  onPageChange(currentPage - 1);
               }}
               disabled={currentPage === 1}
               className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
               Previous
            </button>

            {pages.map((page) => (
               <button
                  key={page}
                  type="button"
                  onClick={() => {
                     onPageChange(page);
                  }}
                  className={`
                     rounded-xl px-3 py-2 text-sm font-semibold transition
                     ${page === currentPage
                        ? "bg-blue-600 text-white"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-50"}
                  `}
               >
                  {page}
               </button>
            ))}

            <button
               type="button"
               onClick={() => {
                  onPageChange(currentPage + 1);
               }}
               disabled={currentPage === totalPages}
               className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
               Next
            </button>
         </div>
      </div>

   );

}


export default Pagination;
