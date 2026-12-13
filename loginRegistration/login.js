// Log in form. If the backend sends the person back with ?error=1 (or ?status=error), show the error notice.
import { mountLayout } from "../shared/layout.js";
import { initForm } from "../shared/formTools.js";
import registrationLoginFetcher from "./registrationLoginFetcher.js";


mountLayout("login");
initForm();

const params = new URLSearchParams(location.search);
const notice = document.querySelector(".noticeError");
const form = document.getElementById('loginForm');
// eto yung sa pag log in
form.addEventListener('submit',async(e)=>{
e.preventDefault();
try{
  const data = Object.fromEntries(new FormData(form));
  // this returns a true so if it is true change the UI and logged in status| ETONG NASA BABANG CODE|
  const response = await registrationLoginFetcher.loginAuthentication(data);          // <----------
   
if(response.boolean){
  console.log(response);
console.log("EDI OKAY");
}

  }catch(error){
console.log("EDEJASDBKBAS",error.message);
}

})

if (notice && (params.has("error") || params.get("status") === "error")) {
  notice.setAttribute("role", "alert");
  notice.hidden = false;
}
