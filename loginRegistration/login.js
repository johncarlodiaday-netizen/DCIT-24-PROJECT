// Log in form. If the backend sends the person back with ?error=1 (or ?status=error), show the error notice.
import { mountLayout } from "../shared/layout.js";
import { initForm } from "../shared/formTools.js";
import { loginUiUpdate } from "../shared/layout.js";
import registrationLoginFetcher from "./registrationLoginFetcher.js";

loginUiUpdate();
mountLayout("login");
initForm();

const params = new URLSearchParams(location.search);
const notice = document.querySelector(".noticeError");
const form = document.getElementById('loginForm');
const logoutBtn = document.getElementById('logoutBtn');
const loginWarning = document.getElementById('loginWarning');


// eto yung sa pag log in

form.addEventListener('submit',async(e)=>{
e.preventDefault();
try{
  const data = Object.fromEntries(new FormData(form));

  const response = await registrationLoginFetcher.loginAuthentication(data);         
   
if(response.boolean){
  localStorage.setItem('status', 1);
  loginUiUpdate();
}

  }catch(error){
console.log("backend response",error.message);
  loginWarning.textContent = error.message;
}

})

logoutBtn.addEventListener('click',async(e)=>{
  e.preventDefault();
  const response = await registrationLoginFetcher.logoutFunction();
  if(!response.boolean){
    localStorage.setItem('status', 0);
  }
  loginUiUpdate();
});
if (notice && (params.has("error") || params.get("status") === "error")) {
  notice.setAttribute("role", "alert");
  notice.hidden = false;
}

