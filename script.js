// Tech Stack Data
const techStack = [
    { name: 'HTML5', icon: '🌐', color: 'from-orange-500 to-red-500' },
    { name: 'CSS', icon: '🎨', color: 'from-blue-500 to-cyan-500' },
    { name: 'Javascript', icon: '⚡', color: 'from-yellow-500 to-orange-500' },
    { name: 'Node.js', icon: '🟢', color: 'from-green-500 to-emerald-500' },
    { name: 'React', icon: '⚛️', color: 'from-cyan-500 to-blue-500' },
    { name: 'Git', icon: '📦', color: 'from-orange-500 to-red-500' },
    { name: 'Github', icon: '🐙', color: 'from-purple-500 to-pink-500' },
    { name: 'Python', icon: '🌐', color: 'from-purple-500 to-pink-500' },
    { name: 'Tailwind', icon: '🎨', color: 'from-purple-500 to-pink-500'}
];

// Services Data
const services = [
    { 
        icon: '💻',
        title: 'Website Development', 
        desc: 'I create responsive and modern web applications that help businesses attract customers and grow online.”', 
        color: 'orange' 
    },
    { 
        icon: '📱',
        title: 'Software Developement', 
        desc: 'I build practical mobile and desktop applications that streamline workflows and solve real business problems.', 
        color: 'blue' 
    },
    { 
        icon: '🖥️',
        title: 'UI/UX Designing', 
        desc: 'I design intuitive and engaging interfaces that improve user experience and make applications easy to use.', 
        color: 'purple' 
    },
    { 
        icon: '🖥️',
        title: 'SEO Optimization', 
        desc: 'I optimize websites for search engines to improve visibility and drive organic traffic.', 
        color: 'green' 
    },
     { 
        icon: '🖥️',
        title: 'Digital Marketing', 
        desc: 'I help businesses grow their online presence through strategic digital marketing campaigns and targeted advertising.', 
        color: 'yellow' 
    }
];

// Stats Data
const stats = [
    { num: '80', symbol: '+', label: 'Completed Projects' },
    { num: '95', symbol: '%', label: 'Client satisfaction' },
    { num: '6', symbol: '+', label: 'Years of experience' }
];

// Projects Data
const projects = [
   {
    title: 'EzzStar Web3 Platform',
    description: 'Decentralized Web3 platform with blockchain integration and secure wallet connectivity',
    gradient: 'from-orange-500 to-pink-500',
    icon: '🛍️',
    tags: ['React', 'Node.js', 'Tailwind', 'PostgreSQL'],
    link: 'https://ezzstar.space'
},
    {
    title: 'CSTrainers – Cybersecurity Training Platform',
    description: 'Enterprise cybersecurity learning platform designed for corporate professionals with structured courses and secure access',
    gradient: 'from-blue-500 to-cyan-500',
    icon: '🛡️',
    tags: ['HTML', 'CSS', 'JavaScript', 'Wix'],
    link: 'https://cstrainers.com'
},
    {
    title: 'Wirasat – Real Estate Platform',
    description: 'Professional real estate website for property listings, client inquiries, and investment opportunities',
    gradient: 'from-purple-500 to-indigo-500',
    icon: '🏢',
    tags: ['React', 'Tailwind', 'Nodejs','Real Estate', 'Lead Generation'],
    link: 'https://wirasat.com'
},
    {
    title: 'Astrology Consultation Platform',
    description: 'Real-time astrology consultation platform with live chat, call booking, and user-astrologer interaction',
    gradient: 'from-green-500 to-emerald-500',
    icon: '🔮',
    tags: ['React', 'nodejs', 'PostgreSQL', 'Real-Time Chat'],
    link: 'https://astrotalk.com'
},
   {
    title: 'Oryx – HR Compliance Tracker',
    description: 'GCC-focused HR compliance management system with automated reminders, document tracking, and regulatory monitoring. (Under Development – For more details, visit LinkedIn)',
    gradient: 'from-red-500 to-rose-500',
    icon: '📊',
    tags: ['React', 'Node.js', 'PostgreSQL', 'SaaS', 'Compliance Automation'],
    link: 'https://www.linkedin.com/in/farhad-omar-9013a3348/'
},
{
  title: 'CIX Ocean',
  description: 'Software, cybersecurity, and IT solutions platform focused on delivering innovative digital services and secure technology solutions for businesses.',
  gradient: 'from-blue-500 to-cyan-500',
  icon: '💻',
  tags: ['Software Solutions', 'Cybersecurity', 'IT Services'],
  link: 'https://cixocean.com/'
}
];

// Contact Info Data
const contactInfo = [
    { icon: '📧', text: 'Email Me', link: 'mailto:farhadomer124@gmail.com', color: 'orange' },
    { icon: '🐙', text: 'Github', link: 'https://github.com/farhadwork', color: 'purple' },
    { icon: '💼', text: 'Lets Connect on Linkedin', link: 'https://www.linkedin.com/in/farhad-omar-9013a3348/', color: 'blue' }
];

// Initialize Tech Stack
function initTechStack() {
    const container = document.getElementById('tech-stack');
    techStack.forEach((tech, index) => {
        const techItem = document.createElement('div');
        techItem.className = 'tech-item group relative overflow-hidden';
        techItem.style.animationDelay = `${index * 100}ms`;
        
        techItem.innerHTML = `
            <div class="relative px-4 py-2.5 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-transparent transition-all duration-300 cursor-default hover:scale-110 hover:shadow-lg">
                <div class="absolute inset-0 bg-gradient-to-r ${tech.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                <div class="relative flex items-center gap-2">
                    <span class="text-lg transform group-hover:scale-125 transition-transform duration-300">${tech.icon}</span>
                    <span class="text-slate-400 group-hover:text-white font-medium transition-colors duration-300">${tech.name}</span>
                </div>
            </div>
        `;
        
        container.appendChild(techItem);
    });
}

// Initialize Services
function initServices() {
    const container = document.getElementById('services');
    services.forEach((service, index) => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card group flex items-start space-x-4 p-6 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/10 cursor-pointer animate-fadeInLeft';
        serviceCard.style.animationDelay = `${index * 200}ms`;
        
        serviceCard.innerHTML = `
            <div class="p-3 rounded-lg bg-gradient-to-br from-${service.color}-500/20 to-${service.color}-600/20 group-hover:from-${service.color}-500/30 group-hover:to-${service.color}-600/30 transition-all text-4xl">
                ${service.icon}
            </div>
            <div class="flex-1">
                <h3 class="text-xl font-bold mb-2 group-hover:text-orange-500 transition-colors">${service.title}</h3>
                <p class="text-slate-400">${service.desc}</p>
            </div>
        `;
        
        container.appendChild(serviceCard);
    });
}

// Initialize Stats
function initStats() {
    const container = document.getElementById('stats');
    stats.forEach((stat, index) => {
        const statCard = document.createElement('div');
        statCard.className = 'stat-card group p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-orange-500/50 transition-all duration-300 hover:scale-110 cursor-pointer animate-fadeInUp';
        statCard.style.animationDelay = `${index * 200}ms`;
        
        statCard.innerHTML = `
            <div class="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                0 <span class="text-orange-500">${stat.symbol}</span>
            </div>
            <p class="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">${stat.label}</p>
        `;
        
        container.appendChild(statCard);
    });
}

// Initialize Projects
function initProjects() {
    const container = document.getElementById('projects-grid');
    projects.forEach((project, index) => {
        const projectLink = document.createElement('a');
        projectLink.href = project.link;
        projectLink.target = '_blank';
        projectLink.rel = 'noopener noreferrer';
        projectLink.className = 'project-card group relative bg-slate-900/50 rounded-2xl overflow-hidden border border-slate-800 hover:border-orange-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/20 cursor-pointer animate-fadeInUp block';
        projectLink.style.animationDelay = `${index * 100}ms`;
        
        const tagsHTML = project.tags.map(tag => 
            `<span class="bg-slate-800 px-3 py-1 rounded-full text-sm text-slate-300 group-hover:bg-orange-500/20 group-hover:text-orange-400 transition-colors">${tag}</span>`
        ).join('');
        
        projectLink.innerHTML = `
            <div class="h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-7xl relative overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span class="relative z-10 transform group-hover:scale-125 transition-transform duration-500">${project.icon}</span>
            </div>
            
            <div class="p-6">
                <h3 class="text-2xl font-bold mb-2 group-hover:text-orange-500 transition-colors">${project.title}</h3>
                <p class="text-slate-400 mb-4 group-hover:text-slate-300 transition-colors">${project.description}</p>
                
                <div class="flex flex-wrap gap-2 mb-4">
                    ${tagsHTML}
                </div>
                
                <div class="text-orange-500 group-hover:text-orange-400 flex items-center gap-2 group-hover:gap-3 transition-all font-medium">
                    View Project 
                    <svg class="w-4 h-4 group-hover:rotate-45 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                </div>
            </div>

            <div class="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-500/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
        `;
        
        container.appendChild(projectLink);
    });
}

// Initialize Contact Info
function initContactInfo() {
    const container = document.getElementById('contact-info');
    contactInfo.forEach((contact, index) => {
        const contactLink = document.createElement('a');
        contactLink.href = contact.link;
        contactLink.target = contact.link.startsWith('mailto:') ? '_self' : '_blank';
        contactLink.rel = contact.link.startsWith('mailto:') ? '' : 'noopener noreferrer';
        contactLink.className = 'group flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 cursor-pointer';
        contactLink.style.animationDelay = `${index * 100}ms`;
        
        contactLink.innerHTML = `
            <div class="p-3 rounded-lg bg-${contact.color}-500/20 group-hover:bg-${contact.color}-500/30 transition-all text-2xl">
                ${contact.icon}
            </div>
            <span class="group-hover:text-orange-500 transition-colors">${contact.text}</span>
        `;
        
        container.appendChild(contactLink);
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                if (window.scrollY > 50) {
                    navbar.classList.add('bg-slate-900/95', 'backdrop-blur-md', 'shadow-lg', 'shadow-orange-500/5');
                    navbar.classList.remove('bg-transparent');
                } else {
                    navbar.classList.remove('bg-slate-900/95', 'backdrop-blur-md', 'shadow-lg', 'shadow-orange-500/5');
                    navbar.classList.add('bg-transparent');
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Active Section Highlighting
function initActiveSection() {
    const sections = ['home', 'about', 'projects', 'contacts'];
    const navLinks = document.querySelectorAll('.nav-link');
    let ticking = false;
    
    function updateActiveSection() {
        let currentSection = 'home';
        
        sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                const rect = element.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    currentSection = section;
                }
            }
        });
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href').substring(1);
            if (href === currentSection) {
                link.classList.add('active', 'bg-orange-500', 'text-white');
                link.classList.remove('text-slate-300');
            } else {
                link.classList.remove('active', 'bg-orange-500', 'text-white');
                link.classList.add('text-slate-300');
            }
        });
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateActiveSection();
                ticking = false;
            });
            ticking = true;
        }
    });
    updateActiveSection();
}

// Smooth Scroll for Navigation Links
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Form Submission Handler
function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    
    form.addEventListener('submit', (e) => {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
    });
}

// Intersection Observer for Fade In Animation
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in-section').forEach(el => {
        observer.observe(el);
    });
}

// Initialize Counter Animation for Stats
function animateValue(element, start, end, duration) {
    if (start === end) return;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Initialize all counter animations when stats come into view
function initCounterAnimations() {
    const statsSection = document.getElementById('stats');
    if (!statsSection) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-card');
                counters.forEach((counter, index) => {
                    if (index >= stats.length) return;
                    
                    const number = parseInt(stats[index].num);
                    if (isNaN(number)) return;
                    
                    const display = counter.querySelector('div');
                    if (!display) return;
                    
                    // Clear existing content
                    display.innerHTML = '';
                    
                    // Create number span
                    const numberSpan = document.createElement('span');
                    numberSpan.textContent = '0';
                    numberSpan.className = 'text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent';
                    
                    // Create symbol span
                    const symbolSpan = document.createElement('span');
                    symbolSpan.textContent = stats[index].symbol;
                    symbolSpan.className = 'text-orange-500';
                    
                    // Append elements
                    display.appendChild(numberSpan);
                    display.appendChild(document.createTextNode(' '));
                    display.appendChild(symbolSpan);
                    
                    // Start animation
                    animateValue(numberSpan, 0, number, 2000);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 }); // Lower threshold to trigger earlier
    
    observer.observe(statsSection);
    
    // Also check if already visible on load
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        // Trigger immediately if visible
        const counters = statsSection.querySelectorAll('.stat-card');
        counters.forEach((counter, index) => {
            if (index >= stats.length) return;
            
            const number = parseInt(stats[index].num);
            if (isNaN(number)) return;
            
            const display = counter.querySelector('div');
            if (!display) return;
            
            display.innerHTML = '';
            
            const numberSpan = document.createElement('span');
            numberSpan.textContent = '0';
            numberSpan.className = 'text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent';
            
            const symbolSpan = document.createElement('span');
            symbolSpan.textContent = stats[index].symbol;
            symbolSpan.className = 'text-orange-500';
            
            display.appendChild(numberSpan);
            display.appendChild(document.createTextNode(' '));
            display.appendChild(symbolSpan);
            
            animateValue(numberSpan, 0, number, 2000);
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initTechStack();
    initServices();
    initStats();
    initProjects();
    initContactInfo();
    initMobileMenu();
    initNavbarScroll();
    initActiveSection();
    initSmoothScroll();
    initContactForm();
    initScrollAnimations();
    initCounterAnimations();
    
    console.log('Portfolio website initialized successfully! 🚀');
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }
    }
});

// Prevent default form submission
window.addEventListener('beforeunload', (e) => {
    const form = document.getElementById('contact-form');
    if (form && form.querySelector('input:not([value=""])')) {
        // Optionally warn user about unsaved changes
    }
});
