// Make an Enquiry form. Prefill (?service= at ?doctor=) galing sa formTools.js.
import { mountLayout } from "../shared/layout.js";
import { initForm } from "../shared/formTools.js";
import { initMobileInputs, initCharCounters } from "../shared/formHelpers.js";

mountLayout("enquiry");
initForm();
initMobileInputs();
initCharCounters();
