function SurfaceCard({

   children,
   className = ""

}) {

   return (

      <div
         className={`
            rounded-[28px] border border-slate-200 bg-white/95
            shadow-lg shadow-slate-200/60
            ${className}
         `}
      >
         {children}
      </div>

   );

}


export default SurfaceCard;
