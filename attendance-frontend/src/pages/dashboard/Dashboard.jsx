import useDashboard from "../../hooks/useDashboard";

import PageHeader from "../../components/layout/PageHeader";
import SurfaceCard from "../../components/cards/SurfaceCard";
import Toast from "../../components/toasts/Toast";


const statCards = (
   stats
) => [
   {
      title: "Total Employees",
      value: stats.totalEmployees,
      accent: "from-blue-600 to-cyan-500"
   },
   {
      title: "Present Today",
      value: stats.presentToday,
      accent: "from-emerald-600 to-teal-500"
   },
   {
      title: "Absent Today",
      value: stats.absentToday,
      accent: "from-rose-600 to-pink-500"
   },
   {
      title: "Attendance Rate",
      value: `${stats.attendanceRate}%`,
      accent: "from-amber-500 to-orange-500"
   }
];


function Dashboard() {

   const {
      stats,
      departmentSummary,
      loading,
      error
   } = useDashboard();


   const graphItems = [
      {
         label: "Present",
         value: stats.presentToday,
         color: "from-emerald-500 to-teal-500"
      },
      {
         label: "Absent",
         value: stats.absentToday,
         color: "from-rose-500 to-pink-500"
      },
      {
         label: "Face Registered",
         value: stats.faceRegistered,
         color: "from-violet-500 to-indigo-500"
      },
      {
         label: "Departments",
         value: stats.departmentCount,
         color: "from-sky-500 to-cyan-500"
      }
   ];


   const maxGraphValue =
      Math.max(
         ...graphItems.map((item) => item.value),
         1
      );


   return (

      <div className="space-y-6">
         <PageHeader
            eyebrow="Overview"
            title="Dashboard"
            description="Attendance summary at a glance."
         />

         <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {statCards(stats).map((card) => (
               <SurfaceCard
                  key={card.title}
                  className={`overflow-hidden bg-gradient-to-br ${card.accent} text-white`}
               >
                  <div className="p-6">
                     <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/80">
                        {card.title}
                     </p>
                     <p className="mt-4 text-4xl font-bold tracking-tight">
                        {loading ? "-" : card.value}
                     </p>
                  </div>
               </SurfaceCard>
            ))}
         </div>

         <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <SurfaceCard className="p-6 sm:p-7">
               <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">
                     Attendance Graph
                  </h2>
                  <span className="text-sm font-medium text-slate-500">
                     Today
                  </span>
               </div>

               <div className="mt-8 flex min-h-[280px] items-end gap-4">
                  {graphItems.map((item) => (
                     <div
                        key={item.label}
                        className="flex flex-1 flex-col items-center gap-3"
                     >
                        <span className="text-sm font-bold text-slate-700">
                           {loading ? "-" : item.value}
                        </span>
                        <div className="flex h-56 w-full items-end rounded-[24px] bg-slate-100 p-2">
                           <div
                              className={`w-full rounded-[18px] bg-gradient-to-t ${item.color} transition-all duration-500`}
                              style={{
                                 height: `${loading ? 10 : Math.max((item.value / maxGraphValue) * 100, item.value > 0 ? 12 : 6)}%`
                              }}
                           />
                        </div>
                        <span className="text-center text-sm font-medium text-slate-500">
                           {item.label}
                        </span>
                     </div>
                  ))}
               </div>
            </SurfaceCard>

            <SurfaceCard className="p-6 sm:p-7">
               <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">
                     Department Summary
                  </h2>
                  <span className="text-sm font-medium text-slate-500">
                     Top Teams
                  </span>
               </div>

               <div className="mt-6 space-y-5">
                  {departmentSummary.length > 0 ? (
                     departmentSummary.map((item) => {
                        const width =
                           stats.totalEmployees > 0
                              ? Math.max((item.total / stats.totalEmployees) * 100, 8)
                              : 0;

                        return (
                           <div key={item.department}>
                              <div className="mb-2 flex items-center justify-between">
                                 <p className="font-semibold text-slate-900">
                                    {item.department}
                                 </p>
                                 <p className="text-sm font-medium text-slate-500">
                                    {loading ? "-" : item.total}
                                 </p>
                              </div>
                              <div className="h-3 rounded-full bg-slate-100">
                                 <div
                                    className="h-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500"
                                    style={{
                                       width: `${width}%`
                                    }}
                                 />
                              </div>
                           </div>
                        );
                     })
                  ) : (
                     <div className="py-16 text-center text-sm font-medium text-slate-500">
                        {loading
                           ? "Loading summary..."
                           : "No department data available."}
                     </div>
                  )}
               </div>
            </SurfaceCard>
         </div>

         <Toast
            message={error}
            type="error"
            isVisible={Boolean(error)}
         />
      </div>

   );

}


export default Dashboard;
