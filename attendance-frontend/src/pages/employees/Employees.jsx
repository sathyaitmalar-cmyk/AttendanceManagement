import { useState } from "react";

import { Link } from "react-router-dom";

import API from "../../api/axios";
import useEmployees from "../../hooks/useEmployees";

import PrimaryButton from "../../components/buttons/PrimaryButton";
import ActionMenu from "../../components/buttons/ActionMenu";
import ConfirmModal from "../../components/modals/ConfirmModal";
import EmployeeDetailsModal from "../../components/modals/EmployeeDetailsModal";
import DataTable from "../../components/tables/DataTable";
import PageHeader from "../../components/layout/PageHeader";


function Employees() {

   const {
      employees,
      deleteEmployee
   } = useEmployees();

   const [isModalOpen, setIsModalOpen] =
      useState(false);

   const [selectedEmployeeId, setSelectedEmployeeId] =
      useState(null);

   const [isViewModalOpen, setIsViewModalOpen] =
      useState(false);

   const [selectedEmployee, setSelectedEmployee] =
      useState(null);

   const [isViewLoading, setIsViewLoading] =
      useState(false);


   const handleViewEmployee = async (id) => {

      try {

         setIsViewModalOpen(true);
         setIsViewLoading(true);

         const token =
            localStorage.getItem("token");

         const response =
            await API.get(
               `/employees/${id}`,
               {
                  headers: {
                     Authorization: `Bearer ${token}`
                  }
               }
            );

         setSelectedEmployee(response.data.data);

      }

      catch (err) {

         console.log(err);
         setSelectedEmployee(null);

      }

      finally {

         setIsViewLoading(false);

      }

   };


   const columns = [

      {
         key: "emp_code",
         header: "Emp Code"
      },
      {
         key: "name",
         header: "Name"
      },
      {
         key: "email",
         header: "Email"
      },
      {
         key: "mobile",
         header: "Mobile"
      },
      {
         key: "department",
         header: "Department"
      },
      {
         key: "designation",
         header: "Designation"
      },
      {
         key: "role_name",
         header: "Role"
      },
      {
         key: "status",
         header: "Status",
         render: (emp) => (
            <span
               className={`
                  inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]
                  ${emp.status === "Y"
                     ? "bg-emerald-50 text-emerald-700"
                     : "bg-slate-100 text-slate-600"}
               `}
            >
               {emp.status === "Y" ? "Active" : "Inactive"}
            </span>
         )
      },
      {
         key: "actions",
         header: "Actions",
         cellClassName: "min-w-[100px]",
         render: (emp) => (
            <ActionMenu
               items={[
                  {
                     label: "View",
                     onClick: () => {
                        handleViewEmployee(emp.id);
                     },
                     className: "text-slate-700 hover:bg-slate-50"
                  },
                  {
                     label: "Edit",
                     to: `/employees/edit/${emp.id}`,
                     component: Link,
                     className: "text-amber-700 hover:bg-amber-50"
                  },
                  {
                     label: "Delete",
                     onClick: () => {
                        setSelectedEmployeeId(emp.id);
                        setIsModalOpen(true);
                     },
                     className: "text-rose-700 hover:bg-rose-50"
                  },
                  {
                     label: "Face Register",
                     to: `/employees/face/${emp.id}`,
                     component: Link,
                     className: "text-emerald-700 hover:bg-emerald-50"
                  }
               ]}
            />
         )
      }

   ];


   return (

      <div className="space-y-6">
         <PageHeader
           
            title="Employees"
            description="View employee details, edit records, delete entries, and register face data from one place."
            actions={(
               <Link to="/employees/add">
                  <PrimaryButton title="Add Employee" />
               </Link>
            )}
         />

         <DataTable
            columns={columns}
            data={employees}
            emptyMessage="No employees available yet"
         />

         <ConfirmModal
            isOpen={isModalOpen}
            title="Delete Employee"
            message="This action will remove the employee record from the directory. Please confirm to continue."
            confirmText="Delete Employee"
            onCancel={() => {
               setIsModalOpen(false);
            }}
            onConfirm={() => {
               deleteEmployee(selectedEmployeeId);
               setIsModalOpen(false);
            }}
         />

         <EmployeeDetailsModal
            isOpen={isViewModalOpen}
            employee={selectedEmployee}
            isLoading={isViewLoading}
            onClose={() => {
               setIsViewModalOpen(false);
               setSelectedEmployee(null);
            }}
         />
      </div>

   );

}


export default Employees;
