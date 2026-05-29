function TextInput({

   label,

   type = "text",

   placeholder,

   value,

   onChange,

   name,

   className = ""

}) {

   return (

      <div className="w-full">

         <label className="block mb-2 text-sm font-medium text-gray-700">

            {label}

         </label>


         <input

            type={type}

            placeholder={placeholder}

            value={value}

            onChange={onChange}

            name={name}

            className={`

               w-full
               border
               border-gray-300
               rounded-lg
               px-4
               py-2.5
               outline-none
               focus:ring-2
               focus:ring-blue-500
               focus:border-blue-500

               ${className}

            `}

         />

      </div>

   );

}


export default TextInput;