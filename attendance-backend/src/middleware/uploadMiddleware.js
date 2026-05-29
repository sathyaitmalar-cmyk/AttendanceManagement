const multer = require("multer");

const path = require("path");




// STORAGE
const storage = multer.diskStorage({

   destination: (
      req,
      file,
      cb
   ) => {

      cb(

         null,

         "src/uploads"

      );

   },



   filename: (
      req,
      file,
      cb
   ) => {

      const uniqueName =

         Date.now()

         + "-"

         + file.originalname;



      cb(

         null,

         uniqueName

      );

   }

});




// FILE FILTER
const fileFilter = (
   req,
   file,
   cb
) => {

   const allowedTypes =

      /jpeg|jpg|png/;



   const extName =

      allowedTypes.test(

         path.extname(
            file.originalname
         ).toLowerCase()

      );



   const mimeType =

      allowedTypes.test(
         file.mimetype
      );



   if (

      extName &&
      mimeType

   ) {

      return cb(
         null,
         true
      );

   }

   else {

      cb(

         "Only images allowed"

      );

   }

};




// UPLOAD
const upload = multer({

   storage,

   fileFilter,

   limits: {

      fileSize:
         5 * 1024 * 1024

   }

});




module.exports = upload;