// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Smooth scroll and active link update on click
const links = document.querySelectorAll('.nav-link');

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    // Close mobile menu if open
    if (navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
    }

    targetSection.scrollIntoView({ behavior: 'smooth' });
  });
});

// Active nav link highlight on scroll
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 100; // Adjust for header height

  sections.forEach(section => {
    if (
      scrollPos >= section.offsetTop &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === section.id) {
          link.classList.add('active');
        }
      });
    }
  });

  // Show or hide scroll to top button
  if (window.scrollY > 300) {
    scrollTopBtn.style.display = 'block';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});

// Skill bar animation
// First, modify HTML skills section to include bars:
/* 
<div class="skill-bar" data-skill="HTML" data-level="90"></div>
*/

// So update your Skills HTML to:

/*
<section id="skill" class="section">
  <h2>Skills</h2>
  <div class="skills-container">
    <div class="skill-bar" data-skill="HTML" data-level="90"></div>
    <div class="skill-bar" data-skill="CSS" data-level="85"></div>
    <div class="skill-bar" data-skill="JavaScript" data-level="80"></div>
    <div class="skill-bar" data-skill="React" data-level="75"></div>
    <div class="skill-bar" data-skill="Node.js" data-level="70"></div>
  </div>
</section>
*/

// JS for animating skill bars

const skillBars = document.querySelectorAll('.skill-bar');

function animateSkills() {
  skillBars.forEach(bar => {
    const skillTop = bar.offsetTop;
    const scrollY = window.scrollY + window.innerHeight;

    if (scrollY > skillTop + 100) { // when visible on screen
      const level = bar.getAttribute('data-level');
      bar.style.width = level + '%';
    }
  });
}

window.addEventListener('scroll', animateSkills);

// Real-time form validation
const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

const nameInput = form.name;
const emailInput = form.email;
const messageInput = form.message;

function validateEmail(email) {
  // Simple email regex validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateField(input) {
  if (!input.value.trim()) {
    input.style.borderColor = 'red';
    return false;
  } else {
    input.style.borderColor = '#9b59b6'; // purple color
    return true;
  }
}

nameInput.addEventListener('input', () => validateField(nameInput));
emailInput.addEventListener('input', () => {
  if (validateEmail(emailInput.value)) {
    emailInput.style.borderColor = '#9b59b6';
  } else {
    emailInput.style.borderColor = 'red';
  }
});
messageInput.addEventListener('input', () => validateField(messageInput));

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const isNameValid = validateField(nameInput);
  const isEmailValid = validateEmail(emailInput.value);
  const isMessageValid = validateField(messageInput);

  if (isNameValid && isEmailValid && isMessageValid) {
    formMessage.style.color = 'green';
    formMessage.textContent = 'Thank you for contacting me! I will get back to you soon.';

    form.reset();

    // Reset border colors
    [nameInput, emailInput, messageInput].forEach(input => {
      input.style.borderColor = '#b49ddb';
    });
  } else {
    formMessage.style.color = 'red';
    formMessage.textContent = 'Please fill in all fields correctly.';
  }
});

// Scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.textContent = '↑ Top';
scrollTopBtn.id = 'scrollTopBtn';
document.body.appendChild(scrollTopBtn);

scrollTopBtn.style.position = 'fixed';
scrollTopBtn.style.bottom = '30px';
scrollTopBtn.style.right = '30px';
scrollTopBtn.style.padding = '10px 15px';
scrollTopBtn.style.fontSize = '16px';
scrollTopBtn.style.backgroundColor = '#9b59b6';
scrollTopBtn.style.color = 'white';
scrollTopBtn.style.border = 'none';
scrollTopBtn.style.borderRadius = '5px';
scrollTopBtn.style.cursor = 'pointer';
scrollTopBtn.style.display = 'none';
scrollTopBtn.style.boxShadow = '0 4px 12px rgba(155, 89, 182, 0.5)';
scrollTopBtn.style.zIndex = '1000';

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
