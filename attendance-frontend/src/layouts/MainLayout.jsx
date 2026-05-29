import {
   Outlet,
   NavLink,
   useNavigate
} from "react-router-dom";

import AppButton from "../components/buttons/AppButton";


const navItems = [
   {
      label: "Dashboard",
      to: "/dashboard",
      icon: (
         <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5"
         >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h7.5v8.25h-7.5V12ZM12.75 3.75H20.25V20.25H12.75V3.75ZM3.75 3.75H11.25V9.75H3.75V3.75Z" />
         </svg>
      )
   },
   {
      label: "Employees",
      to: "/employees",
      icon: (
         <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5"
         >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 19.124a7.5 7.5 0 0 1 15 0A17.933 17.933 0 0 1 12 20.25c-2.676 0-5.216-.584-7.5-1.626Z" />
         </svg>
      )
   },
   {
      label: "Attendance Report",
      to: "/attendance-report",
      icon: (
         <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5"
         >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3.75V6M15.75 3.75V6M4.5 8.25H19.5M5.25 5.25H18.75A1.5 1.5 0 0 1 20.25 6.75V18.75A1.5 1.5 0 0 1 18.75 20.25H5.25A1.5 1.5 0 0 1 3.75 18.75V6.75A1.5 1.5 0 0 1 5.25 5.25ZM9 14.25l2.25 2.25L15 12.75" />
         </svg>
      )
   }
];


function MainLayout() {

   const navigate = useNavigate();

   const employee = JSON.parse(
      localStorage.getItem("employee")
   );


   const handleLogout = () => {

      localStorage.removeItem("token");
      localStorage.removeItem("employee");

      navigate("/login");

   };

   return (

      <div className="flex h-screen bg-slate-100">

         {/* SIDEBAR */}

         <aside className="flex w-[290px] flex-col bg-gradient-to-b from-slate-950 via-blue-900 to-blue-700 px-6 py-7 text-white shadow-2xl shadow-blue-950/20">

            <div className="mb-10">
               <h1 className="text-4xl font-bold tracking-tight">
                  Attendance Management
               </h1>
            </div>


            <nav className="space-y-2">
               {navItems.map((item) => (
                  <NavLink
                     key={item.to}
                     to={item.to}
                     className={({ isActive }) => `
                        group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold
                        transition duration-200
                        ${isActive
                           ? "bg-white text-slate-900 shadow-lg shadow-slate-950/10"
                           : "text-blue-50/90 hover:bg-white/10 hover:text-white"}
                     `}
                  >
                     <span className="shrink-0">
                        {item.icon}
                     </span>
                     <span>
                        {item.label}
                     </span>
                  </NavLink>
               ))}
            </nav>


            <div className="mt-auto rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-md">
               <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-100/80">
                  Signed In User
               </p>

               <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-lg font-bold uppercase text-white">
                     {(employee?.name || "U").slice(0, 1)}
                  </div>

                  <div className="min-w-0">
                     <p className="truncate text-base font-bold text-white">
                        {employee?.name || "User"}
                     </p>
                     <p className="truncate text-sm text-blue-100/85">
                        {employee?.email || "No email"}
                     </p>
                  </div>
               </div>

               <AppButton
                  title="Logout"
                  onClick={handleLogout}
                  variant="danger"
                  className="mt-5 w-full rounded-2xl"
               />
            </div>

         </aside>



         {/* PAGE CONTENT */}

         <div className="flex-1 overflow-auto bg-slate-100 p-6 md:p-8">

            <Outlet />

         </div>

      </div>

   );

}


export default MainLayout;
