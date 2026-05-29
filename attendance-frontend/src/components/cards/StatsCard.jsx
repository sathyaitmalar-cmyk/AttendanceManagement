function StatsCard({

   title,

   count,

   bgColor = "bg-blue-600"

}) {

   return (

      <div className={`

         ${bgColor}

         text-white
         p-6
         rounded-2xl
         shadow-md

      `}>

         <h2 className="text-xl mb-2">

            {title}

         </h2>


         <h1 className="text-4xl font-bold">

            {count}

         </h1>

      </div>

   );

}


export default StatsCard;