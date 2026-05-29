import {
   useEffect,
   useMemo,
   useState
} from "react";

import { Link } from "react-router-dom";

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


const formatInputDate = (date) => {

   const year = date.getFullYear();
   const month = String(
      date.getMonth() + 1
   ).padStart(2, "0");
   const day = String(
      date.getDate()
   ).padStart(2, "0");

   return `${year}-${month}-${day}`;

};


const getTodayDate = () => {

   const today = new Date();

   return formatInputDate(today);

};


const getMonthStartDate = () => {

   const today = new Date();

   return formatInputDate(new Date(
      today.getFullYear(),
      today.getMonth(),
      1
   ));

};


const formatDate = (dateString) => {

   if (!dateString) {
      return "-";
   }


   return new Date(dateString).toLocaleDateString(
      "en-GB",
      {
         day: "2-digit",
         month: "short",
         year: "numeric"
      }
   );

};


const formatImageUrl = (path) => {

   if (!path) {
      return "";
   }


   if (path.startsWith("/uploads/")) {
      return `http://localhost:5001${path}`;
   }


   return `http://localhost:5001/uploads/${path}`;

};


const getTotalHours = (
   checkIn,
   checkOut
) => {

   if (!checkIn || !checkOut) {
      return "-";
   }


   const [inHours, inMinutes, inSeconds] =
      checkIn.split(":").map(Number);

   const [outHours, outMinutes, outSeconds] =
      checkOut.split(":").map(Number);

   const inDate = new Date();
   inDate.setHours(inHours, inMinutes, inSeconds);

   const outDate = new Date();
   outDate.setHours(outHours, outMinutes, outSeconds);

   const diffMs =
      outDate - inDate;


   if (diffMs <= 0) {
      return "-";
   }


   const totalMinutes =
      Math.floor(diffMs / 60000);

   const hours =
      Math.floor(totalMinutes / 60);

   const minutes =
      totalMinutes % 60;

   return `${hours}h ${minutes}m`;

};


function AttendanceDetailedReport() {

   const [filters, setFilters] = useState({
      from_date: getMonthStartDate(),
      to_date: getTodayDate(),
      search: "",
      department: "",
      designation: ""
   });

   const [rows, setRows] =
      useState([]);

   const [options, setOptions] =
      useState({
         departments: [],
         designations: []
      });

   const [loading, setLoading] =
      useState(true);

   const [toast, setToast] = useState({
      show: false,
      message: "",
      type: "success"
   });

   const [currentPage, setCurrentPage] =
      useState(1);

   const rowsPerPage = 10;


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


   const fetchOptions = async () => {

      try {

         const token =
            localStorage.getItem("token");

         const response =
            await API.get(
               "/attendance/report/options",
               {
                  headers: {
                     Authorization: `Bearer ${token}`
                  }
               }
            );

         setOptions(response.data.data);

      }

      catch (err) {

         showToast(
            err.response?.data?.message ||
            "Failed to load filter options"
         );

      }

   };


   const fetchDetailedReport = async () => {

      try {

         setLoading(true);

         const token =
            localStorage.getItem("token");

         const response =
            await API.get(
               "/attendance/report/detailed",
               {
                  params: filters,
                  headers: {
                     Authorization: `Bearer ${token}`
                  }
               }
            );

         setRows(
            response.data.data
         );
         setCurrentPage(1);

      }

      catch (err) {

         showToast(
            err.response?.data?.message ||
            "Failed to load detailed report"
         );

      }

      finally {

         setLoading(false);

      }

   };


   useEffect(() => {

      fetchOptions();
      fetchDetailedReport();

   }, []);


   const totalPages =
      Math.max(
         1,
         Math.ceil(rows.length / rowsPerPage)
      );

   const paginatedRows =
      useMemo(
         () => rows.slice(
            (currentPage - 1) * rowsPerPage,
            currentPage * rowsPerPage
         ),
         [currentPage, rows]
      );


   const exportColumns = [
      {
         header: "Date",
         value: (row) => formatDate(row.attendance_date)
      },
      {
         header: "Emp Code",
         value: (row) => row.emp_code
      },
      {
         header: "Name",
         value: (row) => row.name
      },
      {
         header: "Department",
         value: (row) => row.department || "-"
      },
      {
         header: "Designation",
         value: (row) => row.designation || "-"
      },
      {
         header: "IN Time",
         value: (row) => row.check_in || "-"
      },
      {
         header: "OUT Time",
         value: (row) => row.check_out || "-"
      },
      {
         header: "Total Hours",
         value: (row) => getTotalHours(row.check_in, row.check_out)
      },
      {
         header: "Status",
         value: (row) => row.status || "-"
      },
      {
         header: "IN Location",
         value: (row) => row.latitude_in && row.longitude_in
            ? `${row.latitude_in}, ${row.longitude_in}`
            : "-"
      },
      {
         header: "OUT Location",
         value: (row) => row.latitude_out && row.longitude_out
            ? `${row.latitude_out}, ${row.longitude_out}`
            : "-"
      }
   ];


   const handleExportExcel = () => {

      exportTableToExcel({
         fileName: `attendance-detailed-report-${filters.from_date}-to-${filters.to_date}`,
         title: "Attendance Detailed Report",
         subtitle: `${filters.from_date} to ${filters.to_date}`,
         columns: exportColumns,
         rows
      });

   };


   const handleExportPdf = () => {

      const tableHtml = `
         <table>
            <thead>
               <tr>
                  ${exportColumns.map((column) => `<th>${column.header}</th>`).join("")}
               </tr>
            </thead>
            <tbody>
               ${rows.map((row) => `
                  <tr>
                     ${exportColumns.map((column) => `<td>${column.value(row)}</td>`).join("")}
                  </tr>
               `).join("")}
            </tbody>
         </table>
      `;

      const opened = printTableAsPdf({
         title: "Attendance Detailed Report",
         subtitle: `${filters.from_date} to ${filters.to_date}`,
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
            eyebrow="Detailed Insights"
            title="Attendance Report"
            description="Filter attendance by date, employee, department, and designation to review full check-in and check-out details."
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
                  <Link to="/attendance-report">
                     <AppButton variant="secondary">
                        Back to Report
                     </AppButton>
                  </Link>
               </>
            )}
         />

         <SurfaceCard className="p-6 sm:p-7">
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-6">
               <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                     From
                  </label>
                  <input
                     type="date"
                     value={filters.from_date}
                     onChange={(e) => {
                        setFilters((current) => ({
                           ...current,
                           from_date: e.target.value
                        }));
                     }}
                     className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
               </div>

               <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                     To
                  </label>
                  <input
                     type="date"
                     value={filters.to_date}
                     onChange={(e) => {
                        setFilters((current) => ({
                           ...current,
                           to_date: e.target.value
                        }));
                     }}
                     className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
               </div>

               <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                     Emp Code / Name
                  </label>
                  <input
                     type="text"
                     value={filters.search}
                     onChange={(e) => {
                        setFilters((current) => ({
                           ...current,
                           search: e.target.value
                        }));
                     }}
                     placeholder="Search employee"
                     className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
               </div>

               <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                     Department
                  </label>
                  <select
                     value={filters.department}
                     onChange={(e) => {
                        setFilters((current) => ({
                           ...current,
                           department: e.target.value
                        }));
                     }}
                     className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  >
                     <option value="">
                        All
                     </option>
                     {options.departments.map((department) => (
                        <option
                           key={department}
                           value={department}
                        >
                           {department}
                        </option>
                     ))}
                  </select>
               </div>

               <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                     Designation
                  </label>
                  <select
                     value={filters.designation}
                     onChange={(e) => {
                        setFilters((current) => ({
                           ...current,
                           designation: e.target.value
                        }));
                     }}
                     className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  >
                     <option value="">
                        All
                     </option>
                     {options.designations.map((designation) => (
                        <option
                           key={designation}
                           value={designation}
                        >
                           {designation}
                        </option>
                     ))}
                  </select>
               </div>

               <div className="flex items-end">
                  <AppButton
                     onClick={fetchDetailedReport}
                     disabled={loading}
                     className="w-full"
                  >
                  {loading ? "Loading..." : "Apply"}
                  </AppButton>
               </div>
            </div>
         </SurfaceCard>

         <SurfaceCard className="overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-5">
               
            </div>

            <div className="overflow-x-auto">
               <table className="min-w-[1500px] border-collapse">
                  <thead>
                     <tr className="bg-blue-700 text-left text-sm font-semibold uppercase tracking-[0.12em] text-white">
                        <th className="px-4 py-4">Date</th>
                        <th className="px-4 py-4">Emp Code</th>
                        <th className="px-4 py-4">Name</th>
                        <th className="px-4 py-4">Department</th>
                        <th className="px-4 py-4">Designation</th>
                        <th className="px-4 py-4">IN Photo</th>
                        <th className="px-4 py-4">IN Time</th>
                        <th className="px-4 py-4">OUT Photo</th>
                        <th className="px-4 py-4">OUT Time</th>
                        <th className="px-4 py-4">Total Hours</th>
                        <th className="px-4 py-4">Status</th>
                        <th className="px-4 py-4">IN Location</th>
                        <th className="px-4 py-4">OUT Location</th>
                     </tr>
                  </thead>

                  <tbody>
                     {paginatedRows.length > 0 ? (
                        paginatedRows.map((row) => (
                           <tr
                              key={row.id}
                              className="border-t border-slate-200 text-sm text-slate-700"
                           >
                              <td className="px-4 py-4">
                                 {formatDate(row.attendance_date)}
                              </td>
                              <td className="px-4 py-4 font-medium text-slate-900">
                                 {row.emp_code}
                              </td>
                              <td className="px-4 py-4">
                                 {row.name}
                              </td>
                              <td className="px-4 py-4">
                                 {row.department || "-"}
                              </td>
                              <td className="px-4 py-4">
                                 {row.designation || "-"}
                              </td>
                              <td className="px-4 py-4">
                                 {row.photo_in ? (
                                    <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1">
                                       <img
                                          src={formatImageUrl(row.photo_in)}
                                          alt="IN"
                                          className="h-full w-full object-contain"
                                       />
                                    </div>
                                 ) : "-"}
                              </td>
                              <td className="px-4 py-4">
                                 {row.check_in || "-"}
                              </td>
                              <td className="px-4 py-4">
                                 {row.photo_out ? (
                                    <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1">
                                       <img
                                          src={formatImageUrl(row.photo_out)}
                                          alt="OUT"
                                          className="h-full w-full object-contain"
                                       />
                                    </div>
                                 ) : "-"}
                              </td>
                              <td className="px-4 py-4">
                                 {row.check_out || "-"}
                              </td>
                              <td className="px-4 py-4">
                                 {getTotalHours(
                                    row.check_in,
                                    row.check_out
                                 )}
                              </td>
                              <td className="px-4 py-4 font-semibold text-slate-900">
                                 {row.status || "-"}
                              </td>
                              <td className="px-4 py-4">
                                 {row.latitude_in && row.longitude_in ? (
                                    <a
                                       href={`https://www.google.com/maps?q=${row.latitude_in},${row.longitude_in}`}
                                       target="_blank"
                                       rel="noreferrer"
                                       className="text-blue-600 underline"
                                    >
                                       View Map
                                    </a>
                                 ) : "-"}
                              </td>
                              <td className="px-4 py-4">
                                 {row.latitude_out && row.longitude_out ? (
                                    <a
                                       href={`https://www.google.com/maps?q=${row.latitude_out},${row.longitude_out}`}
                                       target="_blank"
                                       rel="noreferrer"
                                       className="text-blue-600 underline"
                                    >
                                       View Map
                                    </a>
                                 ) : "-"}
                              </td>
                           </tr>
                        ))
                     ) : (
                        <tr>
                           <td
                              colSpan={13}
                              className="px-6 py-16 text-center text-sm font-medium text-slate-500"
                           >
                              No detailed attendance records found.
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


export default AttendanceDetailedReport;
