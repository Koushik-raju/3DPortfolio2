// Portfolio Data
const personalInfo = {
    name: "Koushik Raju S R",
    typewriterText: ["Software Developer", "QA Engineer", "Tech Lead", "Problem Solver"],
    email: "koushikrajusr@gmail.com",
    phone: "+91 9972072644",
    linkedin: "https://linkedin.com/in/koushikraju",
    github: "https://github.com/koushikraju"
};

const skills = [
    { name: "HTML5", level: 90, category: "frontend" },
    { name: "CSS3", level: 85, category: "frontend" },
    { name: "JavaScript", level: 88, category: "frontend" },
    { name: "ReactJS", level: 85, category: "frontend" },
    { name: "MySQL", level: 80, category: "database" },
    { name: "MongoDB", level: 75, category: "database" },
    { name: "AWS", level: 78, category: "cloud" },
    { name: "Jest", level: 82, category: "testing" },
    { name: "Manual Testing", level: 88, category: "testing" }
];

const projects = [
    {
        id: 1,
        title: "Library Management System",
        description: "A comprehensive library management solution with user authentication, book cataloging, and automated fine calculations. Features include book reservation, search functionality, and admin dashboard.",
        techStack: ["ReactJS", "MySQL", "Node.js", "Express"],
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80",
        category: "Full Stack",
        demoLink: "#",
        githubLink: "#"
    },
    {
        id: 2,
        title: "AWS Hosting Project",
        description: "Deployed and managed scalable web applications on AWS infrastructure. Implemented CI/CD pipelines, configured EC2 instances, S3 storage, and CloudFront for optimal performance.",
        techStack: ["AWS EC2", "S3", "CloudFront", "Route53", "Linux"],
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
        category: "Cloud",
        demoLink: "#",
        githubLink: "#"
    },
    {
        id: 3,
        title: "Blockchain Mobile Shop",
        description: "An innovative e-commerce platform for mobile devices leveraging blockchain technology for secure transactions. Features decentralized payment processing and product authenticity verification.",
        techStack: ["Blockchain", "ReactJS", "Solidity", "Web3.js", "MongoDB"],
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
        category: "Blockchain",
        demoLink: "#",
        githubLink: "#"
    }
];

const experience = [
    {
        id: 1,
        company: "Exar",
        position: "Jr Software Tester",
        duration: "Present",
        responsibilities: [
            "Manual testing of web applications ensuring quality standards",
            "Jest automation for unit and integration testing",
            "ReactJS development for frontend components",
            "Bug tracking and documentation"
        ]
    },
    {
        id: 2,
        company: "Omkar Hospital",
        position: "Technical Team Lead",
        duration: "Previous",
        responsibilities: [
            "Managed and maintained hospital websites",
            "Database handling and optimization",
            "Developed staff management systems",
            "Led technical team and coordinated projects"
        ]
    }
];

const categoryColors = {
    frontend: { primary: '#3B82F6', glow: 'rgba(59, 130, 246, 0.5)' },
    database: { primary: '#8B5CF6', glow: 'rgba(139, 92, 246, 0.5)' },
    cloud: { primary: '#10B981', glow: 'rgba(16, 185, 129, 0.5)' },
    testing: { primary: '#F59E0B', glow: 'rgba(245, 158, 11, 0.5)' }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initTypewriter();
    initHeroCard();
    initSkills();
    initProjects();
    initExperience();
    initContact();
    initTiltEffect();
    initScrollAnimations();
});

// Navigation
function initNavigation() {
    const nav = document.getElementById('nav');
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 50);
    });

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('active');
        });
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// Typewriter
function initTypewriter() {
    const element = document.getElementById('typewriter');
    const texts = personalInfo.typewriterText;
    let textIndex = 0, charIndex = 0, isDeleting = false;

    function type() {
        const currentText = texts[textIndex];
        if (!isDeleting) {
            element.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === currentText.length) {
                setTimeout(() => { isDeleting = true; type(); }, 2000);
                return;
            }
        } else {
            element.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }
        }
        setTimeout(type, isDeleting ? 50 : 100);
    }
    type();
}

// Hero Card
function initHeroCard() {
    const card = document.getElementById('hero-card');
    let isFlipped = false;

    card.addEventListener('click', () => {
        isFlipped = !isFlipped;
        card.classList.toggle('flipped', isFlipped);
    });

    card.addEventListener('mousemove', (e) => {
        if (isFlipped) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = (y - rect.height / 2) / 8;
        const rotateY = (rect.width / 2 - x) / 8;
        card.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        if (!isFlipped) {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        }
    });
}

// Skills
function initSkills() {
    const grid = document.getElementById('skills-grid');
    skills.forEach((skill, i) => {
        const colors = categoryColors[skill.category];
        const card = document.createElement('div');
        card.className = 'skill-card card-3d';
        card.setAttribute('data-tilt', '');
        card.style.cssText = `--card-glow: ${colors.glow}; --card-accent: ${colors.primary}; animation-delay: ${i * 0.1}s;`;
        card.innerHTML = `
            <div class="card-3d-depth"></div>
            <div class="skill-icon" style="background: linear-gradient(135deg, ${colors.primary}, ${colors.primary}dd)">${skill.name.substring(0, 2).toUpperCase()}</div>
            <h4 class="skill-name">${skill.name}</h4>
            <div class="skill-bar">
                <div class="skill-progress" data-level="${skill.level}" style="background: linear-gradient(90deg, ${colors.primary}, ${colors.primary}aa)"></div>
            </div>
            <span class="skill-level">${skill.level}%</span>
        `;
        grid.appendChild(card);
    });

    // Animate on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                const progress = entry.target.querySelector('.skill-progress');
                if (progress) {
                    setTimeout(() => {
                        progress.style.width = progress.dataset.level + '%';
                    }, 200);
                }
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));
}

// Projects
function initProjects() {
    const grid = document.getElementById('projects-grid');
    projects.forEach((project, i) => {
        const card = document.createElement('div');
        card.className = 'project-card card-3d';
        card.setAttribute('data-tilt', '');
        card.style.animationDelay = `${i * 0.15}s`;
        card.innerHTML = `
            <div class="card-3d-depth"></div>
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
                <div class="project-overlay"><span class="project-category">${project.category}</span></div>
                <div class="project-shine"></div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">${project.techStack.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
                <button class="btn btn-secondary btn-sm btn-3d" onclick="openModal(${project.id})">View Details</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Modal
function openModal(id) {
    const project = projects.find(p => p.id === id);
    if (!project) return;
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('modal-body');
    body.innerHTML = `
        <div class="card-3d-depth"></div>
        <button class="modal-close" onclick="closeModal()">&times;</button>
        <img src="${project.image}" alt="${project.title}" class="modal-image">
        <h2 class="modal-title">${project.title}</h2>
        <span class="modal-category">${project.category}</span>
        <p class="modal-description">${project.description}</p>
        <h4>Technologies</h4>
        <div class="modal-tech">${project.techStack.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
        <div class="modal-actions">
            <a href="${project.demoLink}" class="btn btn-primary btn-3d" target="_blank">Live Demo</a>
            <a href="${project.githubLink}" class="btn btn-secondary btn-3d" target="_blank">View Code</a>
        </div>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('project-modal').classList.remove('active');
    document.body.style.overflow = '';
}

document.querySelector('.modal-overlay').addEventListener('click', closeModal);

// Experience
function initExperience() {
    const timeline = document.getElementById('timeline');
    experience.forEach((exp, i) => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.style.animationDelay = `${i * 0.2}s`;
        item.innerHTML = `
            <div class="timeline-marker"><div class="marker-pulse"></div></div>
            <div class="timeline-content card-3d" data-tilt>
                <div class="card-3d-depth"></div>
                <span class="timeline-date">${exp.duration}</span>
                <h3 class="timeline-title">${exp.position}</h3>
                <h4 class="timeline-company">${exp.company}</h4>
                <ul class="timeline-list">${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul>
            </div>
        `;
        timeline.appendChild(item);
    });
}

// Contact
function initContact() {
    const container = document.getElementById('contact-methods');
    const icons = { mail: '&#9993;', phone: '&#9742;', linkedin: 'in', github: '&#9830;' };
    const methods = [
        { icon: 'mail', label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
        { icon: 'phone', label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
        { icon: 'linkedin', label: 'LinkedIn', value: 'Connect with me', href: personalInfo.linkedin },
        { icon: 'github', label: 'GitHub', value: 'View my work', href: personalInfo.github }
    ];

    methods.forEach(m => {
        const el = document.createElement('a');
        el.href = m.href;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
        el.className = 'contact-item card-3d';
        el.setAttribute('data-tilt', '');
        el.innerHTML = `
            <div class="card-3d-depth"></div>
            <div class="contact-icon">${icons[m.icon]}</div>
            <div class="contact-text">
                <span class="contact-label">${m.label}</span>
                <span class="contact-value">${m.value}</span>
            </div>
        `;
        container.appendChild(el);
    });

    // Form
    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = document.getElementById('form-message');
        const name = e.target.name.value;
        msg.textContent = `Thank you ${name}! Your message has been sent.`;
        msg.className = 'form-message success';
        e.target.reset();
        setTimeout(() => { msg.className = 'form-message'; }, 5000);
    });
}

// 3D Tilt Effect
function initTiltEffect() {
    document.querySelectorAll('[data-tilt]').forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = (y - rect.height / 2) / 15;
            const rotateY = (rect.width / 2 - x) / 15;
            el.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section-header, .highlight-card, .timeline-item, .contact-item').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}
