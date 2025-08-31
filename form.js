// Form handling for contact and appointment forms using EmailJS.
// Instructions: create a free account at https://www.emailjs.com/
// Replace the placeholders below with your own EmailJS user ID, service ID and template IDs.

const EMAILJS_USER_ID = 'YOUR_EMAILJS_USER_ID'; // replace
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // replace
const EMAILJS_TEMPLATE_CONTACT = 'YOUR_CONTACT_TEMPLATE_ID'; // replace
const EMAILJS_TEMPLATE_APPOINT = 'YOUR_APPOINT_TEMPLATE_ID'; // replace

document.addEventListener('DOMContentLoaded', function(){
  // Contact form
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      contactStatus.hidden = true;
      const data = {
        from_name: contactForm.cname.value,
        from_email: contactForm.cemail.value,
        message: contactForm.cmessage.value
      };
      if(!EMAILJS_SERVICE_ID || EMAILJS_SERVICE_ID.startsWith('YOUR')){
        contactStatus.hidden = false;
        contactStatus.textContent = 'Email service not configured. Please replace EmailJS IDs in js/form.js with your own.';
        return;
      }
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_CONTACT, data)
        .then(()=>{
          contactStatus.hidden = false;
          contactStatus.textContent = 'Message sent successfully. Thank you.';
          contactForm.reset();
        }).catch(err=>{
          contactStatus.hidden = false;
          contactStatus.textContent = 'There was an error sending the message. Please try again later.';
          console.error('EmailJS error', err);
        });
    });
  }

  // Appointment form
  const appointForm = document.getElementById('appointment-form');
  const appointStatus = document.getElementById('appointment-status');
  if(appointForm){
    appointForm.addEventListener('submit', function(e){
      e.preventDefault();
      appointStatus.hidden = true;
      const data = {
        name: appointForm.name.value,
        email: appointForm.email.value,
        phone: appointForm.phone.value,
        date: appointForm.date.value,
        message: appointForm.message.value || ''
      };
      if(!EMAILJS_SERVICE_ID || EMAILJS_SERVICE_ID.startsWith('YOUR')){
        appointStatus.hidden = false;
        appointStatus.textContent = 'Email service not configured. Please replace EmailJS IDs in js/form.js with your own.';
        return;
      }
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_APPOINT, data)
        .then(()=>{
          appointStatus.hidden = false;
          appointStatus.textContent = 'Appointment request sent. We will contact you to confirm.';
          appointForm.reset();
        }).catch(err=>{
          appointStatus.hidden = false;
          appointStatus.textContent = 'Error sending appointment request. Please try again.';
          console.error('EmailJS error', err);
        });
    });
  }
});
