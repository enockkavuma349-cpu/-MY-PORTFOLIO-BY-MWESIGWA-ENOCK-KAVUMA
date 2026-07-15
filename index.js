// 1. Theme Toggle Feature
const themeToggleBtn = document.getElementById('themeToggle');

themeToggleBtn.addEventListener('click', () => {
   const currentTheme = document.documentElement.getAttribute('data-theme');
   let newTheme = 'light';
   
   if (currentTheme !== 'dark') {
       newTheme = 'dark';
   }
   
   document.documentElement.setAttribute('data-theme', newTheme);
});

// 2. Form Submission Handling
const contactForm = document.getElementById('contactForm');
const feedbackDiv = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (event) => {
   // Stop page refresh
   event.preventDefault();
   
   // Grab details
   const name = document.getElementById('userName').value;
   const email = document.getElementById('userEmail').value;

   // Display confirmation
   feedbackDiv.textContent = `Thank you, ${name}! Your message has been sent successfully. We will email you at ${email}.`;
   feedbackDiv.style.display = 'block';

   // Clear the form
   contactForm.reset();

   // Hide message after 5 seconds
   setTimeout(() => {
       feedbackDiv.style.display = 'none';
   }, 5000);
});