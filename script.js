
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('fade-out');
    }, 1500); // Wait a bit for aesthetics
});


//const cursorDot = document.querySelector('.cursor-dot');
//const cursorGlow = document.querySelector('.cursor-glow');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows exactly
    if (cursorDot) {
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
    }

    // Glow follows with delay via native CSS transition or slightly delayed JS (We use CSS transform or direct)
    if (cursorGlow) {
        // use requestAnimationFrame for smoother following if desired, but direct style update works well
        cursorGlow.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: 'forwards' });
    }
});

// Cursor hover effects on links and buttons
const interactiveElements = document.querySelectorAll('a, button, .project-card, .service-card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursorGlow) {
            cursorGlow.style.width = '60px';
            cursorGlow.style.height = '60px';
            cursorGlow.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
        }
    });
    el.addEventListener('mouseleave', () => {
        if (cursorGlow) {
            cursorGlow.style.width = '40px';
            cursorGlow.style.height = '40px';
            cursorGlow.style.backgroundColor = 'transparent';
        }
    });
});

/* =========================================================================
   MOBILE MENU TOGGLE
========================================================================= */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/* =========================================================================
   STICKY HEADER & NAV ACTIVE STATE & SCROLL PROGRESS
========================================================================= */
const header = document.getElementById('header');
const scrollProgress = document.getElementById('scroll-progress-bar');
const backToTop = document.getElementById('back-to-top');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let currentScroll = window.scrollY;

    // Sticky Header
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Back to top button
    if (currentScroll > 500) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }

    // Scroll Progress Bar
    let scrollTop = document.documentElement.scrollTop;
    let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let progress = (scrollTop / scrollHeight) * 100;
    if (scrollProgress) {
        scrollProgress.style.width = progress + '%';
    }

    // Active Nav Link highlight
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        const sectionHeight = section.offsetHeight;
        const id = section.getAttribute('id');

        if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
});

/* =========================================================================
   BACK TO TOP ACTION
========================================================================= */
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* =========================================================================
   THEME TOGGLE
========================================================================= */
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        if (body.classList.contains('light-theme')) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    });
}

/* =========================================================================
   SCROLL REVEAL ANIMATIONS
========================================================================= */
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');

            // If it's the skills section, animate progress bars
            if (reveals[i].classList.contains('skills-categories')) {
                animateProgressBars();
            }
            if (reveals[i].classList.contains('extra-skills')) {
                animateCircularProgress();
            }
        }
    }
}
window.addEventListener('scroll', reveal);
reveal(); // Trigger on load

/* =========================================================================
   TYPING ANIMATION
========================================================================= */
const typingText = document.querySelector('.typing-text');
const words = ["HTML", "CSS", "JavaScript", "Node.js", "React", "MongoDB", "MySQL", "Full Stack Developer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 150;
let erasingDelay = 100;
let newWordDelay = 2000; // Delay before starting to delete

function type() {
    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? erasingDelay : typingDelay;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = newWordDelay;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before typing new word
    }

    setTimeout(type, typeSpeed);
}
document.addEventListener("DOMContentLoaded", () => {
    if (typingText) setTimeout(type, 1000);
});

/* =========================================================================
   SKILL PROGRESS BAR ANIMATION
========================================================================= */
let progressAnimated = false;
function animateProgressBars() {
    if (progressAnimated) return;
    const progressLines = document.querySelectorAll('.progress-line span');
    progressLines.forEach(line => {
        const percent = line.parentElement.getAttribute('data-percent');
        line.style.width = percent + '%';
    });
    progressAnimated = true;
}

/* =========================================================================
   CIRCULAR PROGRESS ANIMATION
========================================================================= */
let circularAnimated = false;
function animateCircularProgress() {
    if (circularAnimated) return;
    const circularProgresses = document.querySelectorAll('.circular-progress');

    circularProgresses.forEach(progress => {
        const valueDisplay = progress.querySelector('.progress-value');
        const targetValue = parseInt(progress.getAttribute('data-target'));

        let startValue = 0;
        let speed = 20; // ms

        let interval = setInterval(() => {
            startValue++;
            if (valueDisplay) {
                valueDisplay.textContent = `${startValue}%`;
            }
            progress.style.background = `conic-gradient(var(--accent) ${startValue * 3.6}deg, rgba(255,255,255,0.1) 0deg)`;

            if (startValue === targetValue) {
                clearInterval(interval);
            }
        }, speed);
    });

    circularAnimated = true;
}

/* =========================================================================
   RIPPLE EFFECT ON BUTTONS
========================================================================= */
const buttons = document.querySelectorAll('.ripple');
buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
        const x = e.clientX - e.target.getBoundingClientRect().left;
        const y = e.clientY - e.target.getBoundingClientRect().top;

        const ripples = document.createElement('span');
        ripples.style.left = x + 'px';
        ripples.style.top = y + 'px';
        ripples.classList.add('ripple-span');
        this.appendChild(ripples);

        setTimeout(() => {
            ripples.remove();
        }, 600);
    });
});

/* =========================================================================
   BACKGROUND PARTICLES (Canvas)
========================================================================= */
const canvas = document.getElementById("particles-canvas");
if (canvas) {
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];
    const numberOfParticles = 80;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = 'rgba(255, 255, 255, 0.2)';
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        particlesArray = [];
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();

            // Connect particles (Optional, but adds to the floating particle feel)
            // for (let j = i; j < particlesArray.length; j++) {
            //     const dx = particlesArray[i].x - particlesArray[j].x;
            //     const dy = particlesArray[i].y - particlesArray[j].y;
            //     const distance = Math.sqrt(dx * dx + dy * dy);
            //     if (distance < 100) {
            //         ctx.beginPath();
            //         ctx.strokeStyle = `rgba(255,255,255,${0.1 - distance/1000})`;
            //         ctx.lineWidth = 0.5;
            //         ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
            //         ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
            //         ctx.stroke();
            //     }
            // }
        }
        requestAnimationFrame(animateParticles);
    }

    init();
    animateParticles();

    window.addEventListener("resize", () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });
}
