import {
   useEffect,
   useMemo,
   useState
} from "react";

import { useNavigate } from "react-router-dom";

import API from "../../api/axios";

import AppButton from "../../components/buttons/AppButton";
import PageHeader from "../../components/layout/PageHeader";
import SurfaceCard from "../../components/cards/SurfaceCard";
import Pagination from "../../components/tables/Pagination";
import Toast from "../../components/toasts/Toast";
import {
   exportTableToExcel,
   printTableAsPdf
} from "../../utils/reportExport";


const monthOptions = [
   "January",
   "February",
   "March",
   "April",
   "May",
   "June",
   "July",
   "August",
   "September",
   "October",
   "November",
   "December"
];


const statusStyles = {
   P: "text-emerald-600",
   A: "text-rose-400",
   L: "text-amber-500",
   HD: "text-blue-500",
   WFH: "text-violet-500"
};


function Attendance() {

   const navigate = useNavigate();

   const today = new Date();

   const [filters, setFilters] = useState({
      search: "",
      month: today.getMonth() + 1,
      year: today.getFullYear()
   });

   const [reportData, setReportData] =
      useState([]);

   const [loading, setLoading] =
      useState(true);

   const [toast, setToast] = useState({
      show: false,
      message: "",
      type: "success"
   });

   const [currentPage, setCurrentPage] =
      useState(1);

   const rowsPerPage = 8;


   const showToast = (
      message,
      type = "error"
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


   const fetchMonthlyReport = async () => {

      try {

         setLoading(true);

         const token =
            localStorage.getItem("token");

         const response =
            await API.get(
               "/attendance/report/monthly",
               {
                  params: filters,
                  headers: {
                     Authorization: `Bearer ${token}`
                  }
               }
            );

         setReportData(
            response.data.data
         );
         setCurrentPage(1);

      }

      catch (err) {

         showToast(
            err.response?.data?.message ||
            "Failed to load attendance report"
         );

      }

      finally {

         setLoading(false);

      }

   };


   useEffect(() => {

      fetchMonthlyReport();

   }, []);


   const daysInMonth =
      new Date(
         filters.year,
         filters.month,
         0
      ).getDate();

   const dayHeaders =
      Array.from(
         { length: daysInMonth },
         (_, index) => {
            const date = new Date(
               filters.year,
               filters.month - 1,
               index + 1
            );

            return {
               day: index + 1,
               weekday:
                  date.toLocaleDateString(
                     "en-US",
                     { weekday: "short" }
                  )
            };
         }
      );

   const totalPages =
      Math.max(
         1,
         Math.ceil(reportData.length / rowsPerPage)
      );

   const paginatedReportData =
      useMemo(
         () => reportData.slice(
            (currentPage - 1) * rowsPerPage,
            currentPage * rowsPerPage
         ),
         [currentPage, reportData]
      );


   const buildMonthlyExportRows = () => (
      reportData.map((employee) => {
         const row = {
            employee:
               `${employee.emp_code} - ${employee.name}`,
            present:
               `${employee.present_count}/${employee.total_days}`
         };

         employee.days.forEach((day) => {
            row[`day_${day.day}`] =
               day.status || "-";
         });

         return row;
      })
   );


   const handleExportExcel = () => {

      const columns = [
         {
            header: "Employee",
            value: (row) => row.employee
         },
         ...dayHeaders.map((header) => ({
            header:
               `${String(header.day).padStart(2, "0")} ${header.weekday}`,
            value: (row) => row[`day_${header.day}`]
         })),
         {
            header: "Present",
            value: (row) => row.present
         }
      ];

      exportTableToExcel({
         fileName: `attendance-report-${filters.month}-${filters.year}`,
         title: "Attendance Report",
         subtitle: `${monthOptions[filters.month - 1]} ${filters.year}`,
         columns,
         rows: buildMonthlyExportRows()
      });

   };


   const handleExportPdf = () => {

      const tableHtml = `
         <table>
            <thead>
               <tr>
                  <th>Employee</th>
                  ${dayHeaders.map((header) => `<th>${String(header.day).padStart(2, "0")} ${header.weekday}</th>`).join("")}
                  <th>Present</th>
               </tr>
            </thead>
            <tbody>
               ${reportData.map((employee) => `
                  <tr>
                     <td>${employee.emp_code} - ${employee.name}</td>
                     ${employee.days.map((day) => `<td>${day.status || "-"}</td>`).join("")}
                     <td>${employee.present_count}/${employee.total_days}</td>
                  </tr>
               `).join("")}
            </tbody>
         </table>
      `;

      const opened = printTableAsPdf({
         title: "Attendance Report",
         subtitle: `${monthOptions[filters.month - 1]} ${filters.year}`,
         tableHtml
      });

      if (!opened) {
         showToast(
            "Popup blocked. Please allow popups to export PDF."
         );
      }

   };


   return (

      <div className="space-y-6">
         <PageHeader
            eyebrow="Attendance Analytics"
            title={`Attendance Report - ${monthOptions[filters.month - 1]} ${filters.year}`}
            description="Review monthly employee attendance, search by employee, and move to the detailed attendance report when you need more information."
            actions={(
               <>
                  <AppButton
                     variant="success"
                     onClick={handleExportExcel}
                  >
                     Export Excel
                  </AppButton>
                  <AppButton
                     variant="secondary"
                     onClick={handleExportPdf}
                  >
                     Export PDF
                  </AppButton>
                  <AppButton
                     variant="secondary"
                     onClick={() => {
                        navigate("/attendance-report/detailed");
                     }}
                  >
                     Detailed Report
                  </AppButton>
               </>
            )}
         />

         <SurfaceCard className="p-6 sm:p-7">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_0.8fr_0.8fr_auto]">
               <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => {
                     setFilters((current) => ({
                        ...current,
                        search: e.target.value
                     }));
                  }}
                  placeholder="Emp code or employee name"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
               />

               <select
                  value={filters.month}
                  onChange={(e) => {
                     setFilters((current) => ({
                        ...current,
                        month: Number(e.target.value)
                     }));
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
               >
                  {monthOptions.map((month, index) => (
                     <option
                        key={month}
                        value={index + 1}
                     >
                        {month}
                     </option>
                  ))}
               </select>

               <input
                  type="number"
                  value={filters.year}
                  onChange={(e) => {
                     setFilters((current) => ({
                        ...current,
                        year: Number(e.target.value)
                     }));
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
               />

               <AppButton
                  onClick={fetchMonthlyReport}
                  disabled={loading}
               >
                  {loading ? "Loading..." : "Apply"}
               </AppButton>
            </div>
         </SurfaceCard>

         <SurfaceCard className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-slate-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
               <div>
                 
               </div>
            </div>

            <div className="overflow-x-auto">
               <table className="min-w-full border-collapse">
                  <thead>
                     <tr className="bg-slate-900 text-white">
                        <th className="sticky left-0 z-10 min-w-[260px] bg-slate-900 px-5 py-4 text-left text-sm font-semibold uppercase tracking-[0.14em]">
                           Employee
                        </th>
                        {dayHeaders.map((header) => (
                           <th
                              key={header.day}
                              className="min-w-[64px] border-l border-slate-700 px-2 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em]"
                           >
                              <div>{String(header.day).padStart(2, "0")}</div>
                              <div className="mt-1 text-[10px] text-slate-300">
                                 {header.weekday}
                              </div>
                           </th>
                        ))}
                        <th className="min-w-[90px] border-l border-slate-700 px-4 py-4 text-center text-sm font-semibold uppercase tracking-[0.14em]">
                           Present
                        </th>
                     </tr>
                  </thead>

                  <tbody>
                     {paginatedReportData.length > 0 ? (
                        paginatedReportData.map((employee) => (
                           <tr
                              key={employee.id}
                              className="border-t border-slate-200 bg-white text-sm text-slate-700"
                           >
                              <td className="sticky left-0 z-[1] bg-white px-5 py-4 align-top">
                                 <p className="font-semibold text-slate-900">
                                    {employee.emp_code} - {employee.name}
                                 </p>
                                 <p className="mt-1 text-xs text-slate-500">
                                    {employee.department || "-"} / {employee.designation || "-"}
                                 </p>
                              </td>

                              {employee.days.map((day) => (
                                 <td
                                    key={`${employee.id}-${day.day}`}
                                    className="border-l border-slate-100 px-2 py-4 text-center"
                                 >
                                    <span className={`text-sm font-semibold ${statusStyles[day.status] || "text-slate-300"}`}>
                                       {day.status || "-"}
                                    </span>
                                 </td>
                              ))}

                              <td className="border-l border-slate-100 px-4 py-4 text-center font-bold text-slate-900">
                                 {employee.present_count}/{employee.total_days}
                              </td>
                           </tr>
                        ))
                     ) : (
                        <tr>
                           <td
                              colSpan={dayHeaders.length + 2}
                              className="px-6 py-16 text-center text-sm font-medium text-slate-500"
                           >
                              No attendance report data found for the selected filters.
                           </td>
                        </tr>
                     )}
                  </tbody>
               </table>
            </div>
         </SurfaceCard>

         <SurfaceCard>
            <Pagination
               currentPage={currentPage}
               totalPages={totalPages}
               onPageChange={(page) => {
                  if (page >= 1 && page <= totalPages) {
                     setCurrentPage(page);
                  }
               }}
            />
         </SurfaceCard>

         <Toast
            message={toast.message}
            type={toast.type}
            isVisible={toast.show}
         />
      </div>

   );

}


export default Attendance;
