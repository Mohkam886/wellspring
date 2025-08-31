
WellSpring Family Clinic - Sample Website
-----------------------------------------
Files included:
- index.html, services.html, bmi.html, appointment.html, about.html, contact.html
- css/style.css
- js/main.js, js/bmi.js, js/form.js

Important setup steps:
1. To enable the contact and appointment forms to send email, sign up at https://www.emailjs.com/
   and replace the placeholders in js/form.js:
     - EMAILJS_USER_ID
     - EMAILJS_SERVICE_ID
     - EMAILJS_TEMPLATE_CONTACT
     - EMAILJS_TEMPLATE_APPOINT
   Also update the small inline emailjs.init('YOUR_EMAILJS_USER_ID') calls in appointment.html and contact.html.

2. Host the site on GitHub Pages, Netlify or another free host. For GitHub Pages, create a repository,
   push these files to the repository root (or gh-pages branch) and enable Pages in repo settings.

3. Test the BMI calculator by entering height in cm and weight in kg. The result will show the BMI and category.

Accessibility and notes:
- Simple semantic markup, alt text can be added to images in assets/ as needed.
- Forms include basic HTML validation and client-side checks.
