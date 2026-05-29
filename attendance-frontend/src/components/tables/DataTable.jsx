function DataTable({

   columns,
   data,
   rowKey = "id",
   emptyMessage = "No records found"

}) {

   return (

      <div className="overflow-visible rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60">
         <div className="overflow-visible">
            <table className="min-w-full border-collapse">
               <thead>
                  <tr className="bg-slate-900 text-left text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">
                     {columns.map((column) => (
                        <th
                           key={column.key}
                           className={`px-5 py-4 ${column.headerClassName || ""}`}
                        >
                           {column.header}
                        </th>
                     ))}
                  </tr>
               </thead>

               <tbody>
                  {data.length > 0 ? (
                     data.map((row, index) => (
                        <tr
                           key={row[rowKey] ?? index}
                           className="border-t border-slate-100 text-sm text-slate-700 transition hover:bg-slate-50/80"
                        >
                           {columns.map((column) => (
                              <td
                                 key={column.key}
                                 className={`px-5 py-4 align-middle ${column.cellClassName || ""}`}
                              >
                                 {column.render
                                    ? column.render(row, index)
                                    : row[column.key]}
                              </td>
                           ))}
                        </tr>
                     ))
                  ) : (
                     <tr>
                        <td
                           colSpan={columns.length}
                           className="px-5 py-16 text-center text-sm font-medium text-slate-500"
                        >
                           {emptyMessage}
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>
      </div>

   );

}


export default DataTable;
