// Log in form. If the backend sends the person back with ?error=1 (or ?status=error), show the error notice.
import { mountLayout } from "../shared/layout.js";
import { initForm } from "../shared/formTools.js";

mountLayout("login");
initForm();

<<<<<<< HEAD:loginRegistration/login.js


=======
const params = new URLSearchParams(location.search);
const notice = document.querySelector(".noticeError");

if (notice && (params.has("error") || params.get("status") === "error")) {
  notice.setAttribute("role", "alert");
  notice.hidden = false;
}
>>>>>>> 3ea3e2ab2eff6792b6346b72ab10bbad6bfb7cd8:pages/login.js
