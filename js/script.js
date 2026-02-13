// ============================================
// Theme Toggle Functionality
// ============================================

const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const body = document.body;

// Load saved theme from localStorage
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    body.classList.add('light-theme');
    themeIcon.textContent = '☀️';
}

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');

    // Update icon and save preference
    if (body.classList.contains('light-theme')) {
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    }
});

// ============================================
// Navbar Scroll Effect
// ============================================

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// Mobile Navigation Toggle
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ============================================
// Smooth Scrolling for Navigation Links
// ============================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Scroll Animation for Sections
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
const sections = document.querySelectorAll('.section');
sections.forEach(section => {
    observer.observe(section);
});

// ============================================
// Form Validation
// ============================================

const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const successMessage = document.getElementById('successMessage');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation functions
function validateName() {
    const nameValue = nameInput.value.trim();

    if (nameValue === '') {
        nameError.textContent = 'Name is required';
        nameInput.style.borderColor = '#ef4444';
        return false;
    } else if (nameValue.length < 2) {
        nameError.textContent = 'Name must be at least 2 characters';
        nameInput.style.borderColor = '#ef4444';
        return false;
    } else {
        nameError.textContent = '';
        nameInput.style.borderColor = '';
        return true;
    }
}

function validateEmail() {
    const emailValue = emailInput.value.trim();

    if (emailValue === '') {
        emailError.textContent = 'Email is required';
        emailInput.style.borderColor = '#ef4444';
        return false;
    } else if (!emailRegex.test(emailValue)) {
        emailError.textContent = 'Please enter a valid email address';
        emailInput.style.borderColor = '#ef4444';
        return false;
    } else {
        emailError.textContent = '';
        emailInput.style.borderColor = '';
        return true;
    }
}

function validateMessage() {
    const messageValue = messageInput.value.trim();

    if (messageValue === '') {
        messageError.textContent = 'Message is required';
        messageInput.style.borderColor = '#ef4444';
        return false;
    } else if (messageValue.length < 10) {
        messageError.textContent = 'Message must be at least 10 characters';
        messageInput.style.borderColor = '#ef4444';
        return false;
    } else {
        messageError.textContent = '';
        messageInput.style.borderColor = '';
        return true;
    }
}

// Real-time validation on input
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
messageInput.addEventListener('blur', validateMessage);

// Clear error on input
nameInput.addEventListener('input', () => {
    if (nameInput.value.trim() !== '') {
        nameError.textContent = '';
        nameInput.style.borderColor = '';
    }
});

emailInput.addEventListener('input', () => {
    if (emailInput.value.trim() !== '') {
        emailError.textContent = '';
        emailInput.style.borderColor = '';
    }
});

messageInput.addEventListener('input', () => {
    if (messageInput.value.trim() !== '') {
        messageError.textContent = '';
        messageInput.style.borderColor = '';
    }
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    // If all fields are valid, show success message
    if (isNameValid && isEmailValid && isMessageValid) {
        // Hide any previous success message
        successMessage.classList.remove('show');

        // Simulate form submission delay
        setTimeout(() => {
            // Show success message
            successMessage.classList.add('show');

            // Reset form
            contactForm.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);
        }, 500);
    }
});

// ============================================
// Button Ripple Effect
// ============================================

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement('span');
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ============================================
// Animate Skill Progress Bars on Scroll
// ============================================

const skillCards = document.querySelectorAll('.skill-card'); // Keeping selector if any remain, but mostly tech-item now

const techItems = document.querySelectorAll('.tech-item');
const techObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Staggered animation
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50); // 50ms delay per item in the view
            techObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

techItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    techObserver.observe(item);
});

// ============================================
// Parallax Effect for Floating Cards
// ============================================

const floatingCards = document.querySelectorAll('.floating-card');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    floatingCards.forEach((card, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        card.style.transform = `translateY(${yPos}px)`;
    });
});

// ============================================
// Add Active State to Navigation Links
// ============================================

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});


// ============================================
// Hero Stars Animation
// ============================================

function initHeroStars() {
    const canvas = document.getElementById('hero-stars');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const heroSection = document.querySelector('.home-section');

    let width, height;
    let stars = [];
    let meteors = [];
    let animationFrameId;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function resize() {
        width = heroSection.offsetWidth;
        height = heroSection.offsetHeight;
        canvas.width = width;
        canvas.height = height;
        createStars();
    }

    class Star {
        constructor() {
            this.init();
        }

        init() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random();
            this.fadeSpeed = Math.random() * 0.02;
            this.fadeDir = 1;

            // Random color: white or soft blue
            const colors = ['#ffffff', '#cbd5e1', '#94a3b8', '#5454d4'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            // Motion
            if (!prefersReducedMotion.matches) {
                this.x += this.speedX;
                this.y += this.speedY;
            }

            // Twinkle (Opacity pulse)
            this.opacity += this.fadeSpeed * this.fadeDir;
            if (this.opacity >= 1 || this.opacity <= 0.2) {
                this.fadeDir *= -1;
            }

            // Wrap around screen
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
        }

        draw() {
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    class Meteor {
        constructor() {
            this.init();
        }

        init() {
            this.x = Math.random() * width;
            this.y = -100;
            this.size = 1 + Math.random() * 2;
            this.speedX = -4 - Math.random() * 4;
            this.speedY = 4 + Math.random() * 4;
            this.length = 80 + Math.random() * 120;
            this.opacity = 1;
            this.active = true;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.opacity -= 0.01;

            if (this.opacity <= 0 || this.y > height + 200 || this.x < -200) {
                this.active = false;
            }
        }

        draw() {
            if (!this.active) return;

            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.lineWidth = this.size;
            ctx.lineCap = 'round';

            // Create trail gradient
            const gradient = ctx.createLinearGradient(
                this.x, this.y,
                this.x - this.speedX * (this.length / 10),
                this.y - this.speedY * (this.length / 10)
            );
            gradient.addColorStop(0, '#ffffff');
            gradient.addColorStop(0.2, '#7e7eeb');
            gradient.addColorStop(1, 'transparent');

            ctx.strokeStyle = gradient;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(
                this.x - this.speedX * (this.length / 10),
                this.y - this.speedY * (this.length / 10)
            );
            ctx.stroke();

            // Head glow
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#5454d4';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    }

    function createStars() {
        stars = [];
        const starCount = Math.floor((width * height) / 8000); // Dynamic count
        for (let i = 0; i < starCount; i++) {
            stars.push(new Star());
        }
    }

    function spawnMeteor() {
        if (prefersReducedMotion.matches) return;

        meteors.push(new Meteor());

        // Schedule next meteor (8-15 seconds)
        const nextSpawn = 8000 + Math.random() * 7000;
        setTimeout(spawnMeteor, nextSpawn);
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        stars.forEach(star => {
            star.update();
            star.draw();
        });

        meteors.forEach((meteor, index) => {
            meteor.update();
            meteor.draw();
            if (!meteor.active) {
                meteors.splice(index, 1);
            }
        });

        animationFrameId = requestAnimationFrame(animate);
    }

    // Initial setup
    resize();
    animate();

    // Start meteor cycle
    setTimeout(spawnMeteor, 5000);

    // Listeners
    window.addEventListener('resize', resize);
}

// ============================================
// Sequential Typing Animation for Hero Section
// ============================================

function initTypingAnimation() {
    const sequence = [
        { id: 'typing-hello', text: 'Hello,', delayAfter: 600 },
        { id: 'typing-text', text: 'I’m Adishree Gajar', delayAfter: 400 },
        { id: 'typing-subtitle', text: 'Welcome to my digital space!', delayAfter: 0 }
    ];

    const typingSpeed = 70; // Slightly more natural tempo
    let sequenceIndex = 0;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        sequence.forEach(item => {
            const el = document.getElementById(item.id);
            if (el) el.textContent = item.text;
        });
        return;
    }

    // Create the persistent inline cursor element
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';

    function typeLine() {
        if (sequenceIndex >= sequence.length) {
            cursor.remove();
            return;
        }

        const currentTask = sequence[sequenceIndex];
        const targetElement = document.getElementById(currentTask.id);

        if (!targetElement) {
            sequenceIndex++;
            typeLine();
            return;
        }

        // Prepare the container: initial empty state + cursor
        targetElement.textContent = '';
        targetElement.appendChild(cursor);

        let charIndex = 0;
        const textToType = currentTask.text;

        function typeChar() {
            if (charIndex < textToType.length) {
                // Append the next character BEFORE the cursor
                const charNode = document.createTextNode(textToType.charAt(charIndex));
                targetElement.insertBefore(charNode, cursor);
                charIndex++;

                // Controlled timing
                setTimeout(typeChar, typingSpeed);
            } else {
                // Current line is finished
                sequenceIndex++;

                if (sequenceIndex < sequence.length) {
                    const nextDelay = currentTask.delayAfter;
                    if (nextDelay > 0) {
                        // Pause on this line with the cursor blinking
                        setTimeout(typeLine, nextDelay);
                    } else {
                        // Move to next line immediately
                        typeLine();
                    }
                } else {
                    // Everything finished - kill the cursor immediately
                    cursor.remove();
                }
            }
        }

        typeChar();
    }

    // Start after initial page load settles
    setTimeout(typeLine, 1000);
}

// ============================================
// Subtle Floating Dots for Light Theme
// ============================================

function initLightDots() {
    const canvas = document.getElementById('bg-dots');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let dots = [];
    let animationFrameId;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        createDots();
    }

    class Dot {
        constructor() {
            this.init();
        }

        init() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = 1 + Math.random() * 3; // Increased size variation (1px to 4px)
            this.vx = (Math.random() - 0.5) * 0.4; // Slightly faster motion
            this.vy = (Math.random() - 0.5) * 0.4;
            this.opacity = 0.2 + Math.random() * 0.2; // Opacity range 0.2 - 0.4

            // Soft lavender-gray and professional accent tones
            const tones = [
                'rgba(129, 140, 248, 0.4)', // Soft Indigo/Lavender
                'rgba(148, 163, 184, 0.35)', // Slate Gray
                'rgba(120, 100, 255, 0.3)', // Soft Lavender
                'rgba(79, 70, 229, 0.25)'   // Faint Indigo
            ];
            this.color = tones[Math.floor(Math.random() * tones.length)];
        }

        update() {
            if (!prefersReducedMotion.matches) {
                this.x += this.vx;
                this.y += this.vy;
            }

            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
        }

        draw() {
            ctx.globalAlpha = 1; // Alpha is already in the RGBA color
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function createDots() {
        dots = [];
        const dotCount = Math.floor((width * height) / 10000); // Slightly increased density
        for (let i = 0; i < dotCount; i++) {
            dots.push(new Dot());
        }
    }

    function animate() {
        // Only render if body has light-theme class
        if (document.body.classList.contains('light-theme')) {
            ctx.clearRect(0, 0, width, height);
            dots.forEach(dot => {
                dot.update();
                dot.draw();
            });
        }
        animationFrameId = requestAnimationFrame(animate);
    }

    resize();
    animate();

    window.addEventListener('resize', resize);
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initHeroStars();
    initTypingAnimation();
    initLightDots();
});

// ============================================
// Console Welcome Message
// ============================================

console.log('%c Welcome to my Portfolio! ', 'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Built with HTML, CSS, and JavaScript ', 'color: #8b5cf6; font-size: 14px;');
console.log('%c Feel free to explore the code! ', 'color: #6366f1; font-size: 12px;');
