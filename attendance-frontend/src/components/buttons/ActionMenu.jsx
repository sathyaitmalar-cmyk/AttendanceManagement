import { useEffect, useRef, useState } from "react";


function ActionMenu({

   items = []

}) {

   const [isOpen, setIsOpen] =
      useState(false);

   const containerRef =
      useRef(null);


   useEffect(() => {

      const handleClickOutside = (event) => {

         if (
            containerRef.current &&
            !containerRef.current.contains(event.target)
         ) {
            setIsOpen(false);
         }

      };


      document.addEventListener(
         "mousedown",
         handleClickOutside
      );


      return () => {
         document.removeEventListener(
            "mousedown",
            handleClickOutside
         );
      };

   }, []);


   const handleActionClick = (action) => {

      action.onClick?.();
      setIsOpen(false);

   };


   return (

      <div
         ref={containerRef}
         className="relative inline-flex"
      >
         <button
            type="button"
            onClick={() => {
               setIsOpen((current) => !current);
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700"
         >
            <span className="sr-only">
               Open actions
            </span>
            <svg
               xmlns="http://www.w3.org/2000/svg"
               viewBox="0 0 24 24"
               fill="currentColor"
               className="h-5 w-5"
            >
               <path d="M12 6.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM12 20.25a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
            </svg>
         </button>


         {isOpen && (
            <div className="absolute right-0 top-12 z-30 min-w-[180px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-200/70">
               {items.map((item) => {
                  const itemClassName =
                     `mb-1 flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-semibold transition last:mb-0 ${item.className || "text-slate-700 hover:bg-slate-50"}`;


                  if (item.to && item.component) {

                     const MenuLink =
                        item.component;

                     return (
                        <MenuLink
                           key={item.label}
                           to={item.to}
                           className={itemClassName}
                           onClick={() => {
                              setIsOpen(false);
                           }}
                        >
                           {item.label}
                        </MenuLink>
                     );

                  }


                  return (
                     <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                           handleActionClick(item);
                        }}
                        className={`${itemClassName} text-left`}
                     >
                        {item.label}
                     </button>
                  );

               })}
            </div>
         )}
      </div>

   );

}


export default ActionMenu;
