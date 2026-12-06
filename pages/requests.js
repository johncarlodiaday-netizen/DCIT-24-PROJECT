import { mountLayout } from "../shared/layout.js";
import { initForm } from "../shared/formTools.js";
import { initMobileInputs, initCharCounters } from "../shared/formHelpers.js";

function initVisitDateLimit() {
const visitDate = document.getElementById("rqVisitDate");
if (!visitDate) return;
  // The check-up date cannot be in the future.
visitDate.max = new Date().toLocaleDateString("en-CA");
}

mountLayout("requests");
initVisitDateLimit();
initForm();
initMobileInputs();
initCharCounters();
