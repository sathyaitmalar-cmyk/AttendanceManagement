const basePrintStyles = `
   body {
      font-family: Arial, sans-serif;
      margin: 24px;
      color: #0f172a;
   }
   h1 {
      margin: 0 0 8px;
      font-size: 26px;
   }
   p {
      margin: 0 0 18px;
      color: #475569;
   }
   table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
   }
   th, td {
      border: 1px solid #cbd5e1;
      padding: 8px;
      text-align: left;
      vertical-align: top;
   }
   th {
      background: #1d4ed8;
      color: #ffffff;
   }
`;


export const exportTableToExcel = ({
   fileName,
   title,
   subtitle,
   columns,
   rows
}) => {

   const headers = columns.map((column) => column.header);

   const bodyRows = rows.map((row) => (
      `<tr>${columns.map((column) => `<td>${column.value(row) ?? ""}</td>`).join("")}</tr>`
   )).join("");

   const html = `
      <html>
         <head>
            <meta charset="utf-8" />
            <style>${basePrintStyles}</style>
         </head>
         <body>
            <h1>${title}</h1>
            <p>${subtitle}</p>
            <table>
               <thead>
                  <tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr>
               </thead>
               <tbody>
                  ${bodyRows}
               </tbody>
            </table>
         </body>
      </html>
   `;


   const blob = new Blob(
      [html],
      { type: "application/vnd.ms-excel" }
   );

   const link = document.createElement("a");
   const url = URL.createObjectURL(blob);

   link.href = url;
   link.download = `${fileName}.xls`;
   link.click();

   URL.revokeObjectURL(url);

};


export const printTableAsPdf = ({
   title,
   subtitle,
   tableHtml
}) => {

   const printWindow =
      window.open("", "_blank", "width=1200,height=800");


   if (!printWindow) {
      return false;
   }


   printWindow.document.write(`
      <html>
         <head>
            <title>${title}</title>
            <style>${basePrintStyles}</style>
         </head>
         <body>
            <h1>${title}</h1>
            <p>${subtitle}</p>
            ${tableHtml}
         </body>
      </html>
   `);

   printWindow.document.close();
   printWindow.focus();
   printWindow.print();

   return true;

};
