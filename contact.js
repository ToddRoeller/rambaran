"use strict";
const form = document.getElementById("consultation");
const status = document.getElementById("form-status");
const phone = form.elements.phone;
const sms = form.elements.sms_consent;
const consentText = "I agree to receive non-promotional SMS from Valley Medicare Group, LLC at the mobile number provided, including responses to my inquiry and consultation scheduling, confirmations and reminders.";
function validatePhone(){
  const digits=phone.value.replace(/\D/g,"");
  phone.setCustomValidity(sms.checked && !(digits.length===10 || (digits.length===11 && digits.startsWith("1"))) ? "Enter a valid mobile number to opt in to SMS, or uncheck SMS consent." : "");
}
sms.addEventListener("change",validatePhone);
phone.addEventListener("input",validatePhone);
form.addEventListener("submit", function(event){
  event.preventDefault();
  validatePhone();
  if(!form.reportValidity()) return;
  const data=new FormData(form);
  const lines=[
    "Consultation request for Valley Medicare Group, LLC",
    "Name: "+data.get("first")+" "+data.get("last"),
    "Email: "+data.get("email"),
    "Mobile phone: "+(data.get("phone") || "Not provided"),
    "Topic: "+(data.get("topic") || "Not specified"),
    "Question: "+(data.get("message") || "Not provided"),
    "",
    "SMS opt-in: "+(sms.checked ? "YES — affirmative opt-in" : "NO — no SMS consent"),
    ...(sms.checked ? [consentText,"Message frequency may vary. Message and data rates may apply. Reply STOP to unsubscribe or HELP for support. Consent is optional and not a condition of purchase or service.","Consent prepared at "+new Date().toISOString(),"Privacy Policy: "+new URL("privacy-policy.html",location.href).href,"SMS Terms: "+new URL("sms-terms.html",location.href).href] : []),
    "Source: "+location.href,
    "Please follow up by phone or email unless SMS consent is affirmative."
  ];
  location.href="mailto:info@valleymedicaregroup.com?subject="+encodeURIComponent("Valley Medicare Group consultation request")+"&body="+encodeURIComponent(lines.join("\n"));
  status.textContent="Your email draft should open in your email app. Review it and send it there. Nothing has been sent from this website. If no draft opens, use our online contact form.";
});
document.getElementById("prepare-email").disabled=false;