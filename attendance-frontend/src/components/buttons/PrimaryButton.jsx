import AppButton from "./AppButton";


function PrimaryButton(props) {

   return (
      <AppButton
         variant="primary"
         size="md"
         {...props}
      />
   );

}


export default PrimaryButton;
