// EMAIL VALIDATION
export const validateEmail = (email) => {

   const regex =

      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

   return regex.test(email);

};




// MOBILE VALIDATION
export const validateMobile = (mobile) => {

   const regex = /^[0-9]{10}$/;

   return regex.test(mobile);

};




// PASSWORD VALIDATION
export const validatePassword = (password) => {

   return password.length >= 6;

};




// REQUIRED VALIDATION
export const isRequired = (value) => {

   return value.trim() !== "";

};


// IMAGE VALIDATION
export const validateImageFile = (file) => {

   if (!file) {

      return "";

   }


   const allowedTypes = [

      "image/jpeg",
      "image/jpg",
      "image/png"

   ];


   if (!allowedTypes.includes(file.type)) {

      return "Only JPG, JPEG, or PNG images are allowed";

   }


   if (file.size > 5 * 1024 * 1024) {

      return "Image size must be less than 5MB";

   }


   return "";

};


// EMPLOYEE FORM VALIDATION
export const validateEmployeeFields = (formData) => {

   const nextErrors = {};


   if (!isRequired(formData.emp_code || "")) {

      nextErrors.emp_code = "Employee code is required";

   }


   if (!isRequired(formData.name || "")) {

      nextErrors.name = "Employee name is required";

   }


   if (!isRequired(formData.email || "")) {

      nextErrors.email = "Email is required";

   }
   else if (!validateEmail(formData.email)) {

      nextErrors.email = "Invalid email format";

   }


   if (!isRequired(formData.mobile || "")) {

      nextErrors.mobile = "Mobile number is required";

   }
   else if (!validateMobile(formData.mobile)) {

      nextErrors.mobile = "Mobile must be 10 digits";

   }


   if (!isRequired(formData.department || "")) {

      nextErrors.department = "Department is required";

   }


   if (!isRequired(formData.designation || "")) {

      nextErrors.designation = "Designation is required";

   }


   if (!isRequired(String(formData.role_id || ""))) {

      nextErrors.role_id = "Role ID is required";

   }


   if (!isRequired(formData.status || "")) {

      nextErrors.status = "Status is required";

   }


   return nextErrors;

};
