/* ==========================================================================
   Praveen P Portfolio - Main Application JavaScript
   Interactive Canvas, Dynamic Section Loader, Typewriter, Modals & Toast Engine
   ========================================================================== */

// Embedded Project Data Fallback for standalone file:// opening
const PROJECTS_DATA = {
    "settlesmart": {
        "title": "SettleSmart – Expense Sharing Platform",
        "category": "Java & Spring Boot Backend",
        "subtitle": "Splitwise-Inspired Expense Sharing & Automated Debt Settlement Platform",
        "stack": ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "H2 Database", "RESTful APIs", "OOP Architecture"],
        "overview": "SettleSmart is a robust financial backend service engineered using Core Java and Spring Boot. It simplifies group expense tracking, equal and custom expense splitting, and minimizes total transactions through a debt settlement optimization algorithm.",
        "keyFeatures": [
            "Group & Member Management APIs with structured endpoint design adhering to MVC architecture.",
            "Custom Splitting Algorithms using Java BigDecimal to guarantee zero floating-point precision errors.",
            "Optimized Settlement Engine using graph/greedy reduction algorithms to minimize net transactions between members.",
            "Clean Layered Architecture separating Controller, Service, Repository, and DTO layers following SOLID principles.",
            "RESTful Endpoint Design with comprehensive error handling and status responses."
        ],
        "githubLink": "https://github.com/praveen161942/Springboot-Expense-Splitter",
        "demoLink": "https://github.com/praveen161942/Springboot-Expense-Splitter"
    },
    "media-intelligence": {
        "title": "Media Intelligence: Real vs Rendered Content",
        "category": "AI & Computer Vision",
        "subtitle": "AI-Powered Real-Time Detection of AI-Generated vs Authentic Media",
        "stack": ["Python", "OpenCV", "YOLOv8", "Deep Learning", "Computer Vision", "OOP Service Layer"],
        "overview": "Published & presented paper at Bannari Amman Institute of Technology (2026). Developed a real-time object detection and classification system utilizing YOLOv8 and deep learning to identify AI-generated rendered media versus authentic digital media.",
        "keyFeatures": [
            "Low-Latency Screen Monitoring and live video stream analysis pipeline.",
            "YOLOv8 Object Detection model fine-tuned for visual artifacts and forensic pattern extraction.",
            "Modular OOP Architecture in Python mirroring Java backend service patterns for maintainability.",
            "Published & Presented at National Level Conference 2026."
        ],
        "githubLink": "https://github.com/praveen161942/Media-Intelligence-for-Recognition-of-Real-and-Rendered-Media",
        "demoLink": "https://github.com/praveen161942/Media-Intelligence-for-Recognition-of-Real-and-Rendered-Media"
    },
    "virtual-hci": {
        "title": "Virtual Interaction System with Automation",
        "category": "HCI & Computer Vision",
        "subtitle": "Real-Time Event-Driven Gesture Controlled Human-Computer Interface",
        "stack": ["Python", "OpenCV", "MediaPipe", "PyAutoGUI", "NumPy", "Event-Driven Architecture"],
        "overview": "Published & presented paper at Dhanalakshmi Srinivasan College (2025). Engineered an event-driven virtual interaction system achieving 25–30 FPS real-time performance with ultra-low latency gesture recognition.",
        "keyFeatures": [
            "Real-time hand tracking and landmark mapping via MediaPipe & OpenCV.",
            "Achieved 25–30 FPS with low latency event dispatching for seamless user interaction.",
            "Automated OS-level virtual mouse clicks, dynamic scrolling, and desktop controls using PyAutoGUI.",
            "Comprehensive testing and validation across varied lighting environments."
        ],
        "githubLink": "https://github.com/praveen161942/VIRTUAL-INTERACTION-SYSTEM-WITH-AUTOMATION-",
        "demoLink": "https://github.com/praveen161942/VIRTUAL-INTERACTION-SYSTEM-WITH-AUTOMATION-"
    },
    "speech-office": {
        "title": "Speech Recognition for MS Office Applications",
        "category": "Desktop Integration & Automation",
        "subtitle": "OS-Level API Integration for Voice-Controlled Desktop Productivity",
        "stack": ["Python", "PyWin32", "SpeechRecognition", "OS-Level APIs", "Clean Service Layers"],
        "overview": "Built an OS-level API integration system enabling hands-free voice control and dictation across Microsoft Office applications like Word and PowerPoint.",
        "keyFeatures": [
            "Integration with Windows COM interface via PyWin32 for direct Office automation.",
            "Speech-to-text processing using speech recognition models.",
            "Modular code structure analogous to Java service layers connecting external API contracts.",
            "Robust exception handling and audio stream noise cancellation."
        ],
        "githubLink": "https://github.com/praveen161942/Speech-Recognition-For-MS-Office-Application",
        "demoLink": "https://github.com/praveen161942/Speech-Recognition-For-MS-Office-Application"
    }
};

document.addEventListener('DOMContentLoaded', async () => {
    // Initialize Core Modules
    await initSectionsLoader();
    initParticleCanvas();
    initTypewriterEffect();
    initNavbarScroll();
    initMobileMenu();
    initFiltersAndTabs();
    initModalEvents();
    initScrollTopButton();
});

/* ==========================================================================
   1. Dynamic Section Loader
   ========================================================================== */
async function initSectionsLoader() {
    const sections = document.querySelectorAll('.section-block[data-section-src]');
    
    for (const section of sections) {
        const src = section.getAttribute('data-section-src');
        try {
            const response = await fetch(src);
            if (response.ok) {
                const html = await response.text();
                section.innerHTML = html;
            } else {
                throw new Error(`Failed to load ${src}`);
            }
        } catch (error) {
            console.warn(`Section loader fallback for ${src}:`, error.message);
        }
    }
    
    bindDynamicEvents();
}

function bindDynamicEvents() {
    initFiltersAndTabs();
}

/* ==========================================================================
   2. Interactive Canvas Background (Particles & Glowing Nodes)
   ========================================================================== */
function initParticleCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 18), 70);

    let mouse = { x: null, y: null, radius: 140 };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 2 + 1;
            this.color = Math.random() > 0.5 ? '#06b6d4' : '#6366f1';
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            if (mouse.x && mouse.y) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    let force = (mouse.radius - dist) / mouse.radius;
                    this.x -= (dx / dist) * force * 3;
                    this.y -= (dy / dist) * force * 3;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 8;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;
                let dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(6, 182, 212, ${1 - dist / 130 * 0.8})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================================================
   3. Typewriter Effect in Hero Section
   ========================================================================== */
function initTypewriterEffect() {
    const target = document.getElementById('typing-text');
    if (!target) return;

    const titles = [
        "Full Stack Developer & ML Engineer",
        "Spring Boot & REST API Specialist",
        "AI, Deep Learning & Computer Vision",
        "TensorFlow, PyTorch & YOLOv8 Engine",
        "Clean Architecture & SOLID Principles"
    ];

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentTitle = titles[titleIndex];

        if (isDeleting) {
            target.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            target.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentTitle.length) {
            isDeleting = true;
            typingSpeed = 1800;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 400;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

/* ==========================================================================
   4. Navbar Scrollspy & Scrolled State
   ========================================================================== */
function initNavbarScroll() {
    const navbarContainer = document.querySelector('.navbar-container');
    const sections = document.querySelectorAll('.section-block, header');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbarContainer.classList.add('scrolled');
        } else {
            navbarContainer.classList.remove('scrolled');
        }

        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   5. Mobile Navigation Menu Toggle
   ========================================================================== */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ==========================================================================
   6. Projects Filter & Experience Timeline Tabs
   ========================================================================== */
function initFiltersAndTabs() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-project-category');

                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    const tabBtns = document.querySelectorAll('.tab-btn');
    const timelineItems = document.querySelectorAll('.timeline-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-timeline-tab');

            timelineItems.forEach(item => {
                const itemCat = item.getAttribute('data-category');

                if (category === 'all' || itemCat === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

/* ==========================================================================
   7. Project Detail Modal Controller
   ========================================================================== */
function openProjectModal(projectId) {
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const project = PROJECTS_DATA[projectId];

    if (!modal || !modalBody || !project) return;

    const stackBadges = project.stack.map(tech => `<span class="tech-badge"><i class="fa-solid fa-code"></i> ${tech}</span>`).join(' ');
    const featureItems = project.keyFeatures.map(feat => `<li><i class="fa-solid fa-check-circle" style="color: var(--accent-cyan);"></i> ${feat}</li>`).join('');

    modalBody.innerHTML = `
        <div style="margin-bottom: 16px;">
            <span class="tech-badge" style="background: rgba(6, 182, 212, 0.15); color: var(--accent-cyan); font-weight: 600;">
                ${project.category}
            </span>
        </div>
        <h2 style="font-family: var(--font-heading); font-size: 1.8rem; color: var(--text-primary); margin-bottom: 8px;">
            ${project.title}
        </h2>
        <p style="color: var(--accent-cyan); font-weight: 500; font-size: 1rem; margin-bottom: 20px;">
            ${project.subtitle}
        </p>

        <div style="margin-bottom: 24px;">
            <h4 style="font-family: var(--font-heading); color: var(--text-secondary); margin-bottom: 8px;">Technologies & Tools</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">${stackBadges}</div>
        </div>

        <div style="margin-bottom: 24px;">
            <h4 style="font-family: var(--font-heading); color: var(--text-secondary); margin-bottom: 8px;">Project Overview</h4>
            <p style="color: var(--text-muted); font-size: 0.98rem; line-height: 1.7;">${project.overview}</p>
        </div>

        <div style="margin-bottom: 28px;">
            <h4 style="font-family: var(--font-heading); color: var(--text-secondary); margin-bottom: 12px;">Key Engineering Highlights</h4>
            <ul style="list-style: none; padding: 0; display: flex; flex-direction: column; gap: 10px; color: var(--text-secondary); font-size: 0.95rem;">
                ${featureItems}
            </ul>
        </div>

        <div style="display: flex; gap: 16px; flex-wrap: wrap; border-top: 1px solid var(--glass-border); padding-top: 20px;">
            <a href="${project.githubLink}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
                <i class="fa-brands fa-github"></i> View GitHub Repository
            </a>
            <button class="btn btn-secondary btn-sm" onclick="closeProjectModal()">
                <i class="fa-solid fa-xmark"></i> Close Preview
            </button>
        </div>
    `;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
}

function initModalEvents() {
    const closeBtn = document.getElementById('modal-close-btn');
    const backdrop = document.querySelector('.modal-backdrop');

    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
    if (backdrop) backdrop.addEventListener('click', closeProjectModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeProjectModal();
    });
}

/* ==========================================================================
   8. Copy to Clipboard & Toast Notifications
   ========================================================================== */
function copyToClipboard(text, successMessage) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(successMessage);
        }).catch(err => {
            console.error('Copy failed', err);
            fallbackCopy(text, successMessage);
        });
    } else {
        fallbackCopy(text, successMessage);
    }
}

function fallbackCopy(text, successMessage) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
        document.execCommand('copy');
        showToast(successMessage);
    } catch (err) {
        showToast('Failed to copy text.');
    }
    document.body.removeChild(textArea);
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--accent-emerald);"></i> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* ==========================================================================
   9. Contact Form Handling (Backend REST API + Mailto Client Fallback)
   ========================================================================== */
async function handleFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const subject = document.getElementById('form-subject').value;
    const message = document.getElementById('form-message').value;

    const payload = { name, email, subject, message };

    // Try posting to Spring Boot REST backend
    try {
        const response = await fetch('/api/v1/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            showToast(`Thank you, ${name}! Your message has been received by Praveen's Java backend.`);
            document.getElementById('contact-form').reset();
            return;
        }
    } catch (err) {
        console.warn("Spring Boot backend offline, falling back to mailto link:", err);
    }

    // Direct mailto fallback if backend is offline or site hosted statically
    const mailtoUrl = `mailto:praveen161942@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
    window.location.href = mailtoUrl;

    showToast(`Opening email client for ${name}...`);
    document.getElementById('contact-form').reset();
}

/* ==========================================================================
   10. Floating Scroll-To-Top Button
   ========================================================================== */
function initScrollTopButton() {
    const btn = document.getElementById('scroll-top-btn');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
