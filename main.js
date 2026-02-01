// Typed.js for small headline (if desired)
document.addEventListener('DOMContentLoaded', function () {
    console.log('Portfolio loaded successfully');
    
    try {
        // Only initialize Typed.js if a dedicated `.typed` element exists.
        if (document.querySelector('.typed')) {
            new Typed('.typed', {
                strings: ['AI/ML Engineer', 'LLMs & NLP', 'Research & Production ML'],
                typeSpeed: 60,
                backSpeed: 35,
                backDelay: 1400,
                loop: true,
                attr: null,
                bindInputFocusEvents: false,
            });
        }
    } catch(e) {
        console.log('Typed.js error:', e);
    }

    // ===== STREAMING EFFECT FOR HEADLINE =====
    const headlineEl = document.getElementById('headline-toggle');
    if (headlineEl) {
        // Store original text and clear element
        const originalText = headlineEl.textContent;
        headlineEl.textContent = '';
        
        console.log('Initializing headline typing effect...');
        
        // Create typing effect with better settings
        new Typed('#headline-toggle', {
            strings: [originalText],
            typeSpeed: 60,
            backSpeed: 30,
            startDelay: 800,
            loop: true,
            showCursor: false,
            cursorChar: '|',
            autoInsertCss: true,
            contentType: 'html',
            onComplete: function(self) {
                // Pause before restarting
                setTimeout(() => {
                    self.reset();
                }, 20000);
            }
        });
    }

    // Set year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile navigation toggle
    const navToggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('nav');
    
    if (navToggle && nav) {
        navToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            nav.classList.toggle('active');
            navToggle.innerHTML = nav.classList.contains('active') 
                ? '<i class="bx bx-x"></i>' 
                : '<i class="bx bx-menu"></i>';
        });

        // Close mobile nav when clicking outside
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
                nav.classList.remove('active');
                navToggle.innerHTML = '<i class="bx bx-menu"></i>';
            }
        });

        // Close mobile nav when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                navToggle.innerHTML = '<i class="bx bx-menu"></i>';
            });
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                
                // Update active navigation link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
                
                // Smooth scroll to target
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Theme toggle functionality
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = themeBtn ? themeBtn.querySelector('.theme-icon') : null;
    
    // Check for saved theme or prefer-color-scheme
    function getPreferredTheme() {
        const savedTheme = localStorage.getItem('site-theme');
        if (savedTheme) return savedTheme;
        
        // Check system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            return 'light';
        }
        return 'dark';
    }
    
    // Apply theme
    function applyTheme(theme) {
        console.log('Applying theme:', theme);
        
        if (theme === 'light') {
            document.body.classList.add('light');
            if (themeIcon) {
                themeIcon.className = 'bx bx-sun theme-icon';
            }
            // Update theme button title
            if (themeBtn) {
                themeBtn.setAttribute('aria-label', 'Switch to dark theme');
                themeBtn.title = 'Switch to dark theme';
            }
        } else {
            document.body.classList.remove('light');
            if (themeIcon) {
                themeIcon.className = 'bx bx-moon theme-icon';
            }
            // Update theme button title
            if (themeBtn) {
                themeBtn.setAttribute('aria-label', 'Switch to light theme');
                themeBtn.title = 'Switch to light theme';
            }
        }
        
        localStorage.setItem('site-theme', theme);
    }
    
    // Initialize theme
    const currentTheme = getPreferredTheme();
    if (themeBtn) {
        applyTheme(currentTheme);
        
        // Toggle theme on button click
        themeBtn.addEventListener('click', function() {
            const nextTheme = document.body.classList.contains('light') ? 'dark' : 'light';
            applyTheme(nextTheme);
            
            // Add animation to icon
            if (themeIcon) {
                themeIcon.style.transform = 'rotate(180deg)';
                setTimeout(() => {
                    themeIcon.style.transform = 'rotate(0deg)';
                }, 300);
            }
        });
    }

    // Listen for system theme changes
    if (window.matchMedia) {
        const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: light)');
        colorSchemeQuery.addEventListener('change', function(e) {
            // Only update if user hasn't set a preference
            if (!localStorage.getItem('site-theme')) {
                applyTheme(e.matches ? 'light' : 'dark');
            }
        });
    }

    // Contact form handling
    const form = document.getElementById('contact-form');
    const result = document.getElementById('form-result');
    
    if (form && result) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Try to POST to backend endpoint first
            fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    name: name, 
                    email: email, 
                    message: message 
                })
            })
            .then(function(res) {
                if (!res.ok) throw new Error('Network response was not ok');
                return res.json();
            })
            .then(function(json) {
                result.textContent = json.message || 'Message sent — thank you!';
                result.style.color = '#10b981';
                form.reset();
            })
            .catch(function(err) {
                console.log('Contact form error:', err);
                
                // Fallback to mailto
                const subject = encodeURIComponent('Portfolio inquiry from ' + name);
                const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
                const mailto = 'mailto:tyagiafreen786@gmail.com?subject=' + subject + '&body=' + body;
                
                // Try to open mail client
                window.location.href = mailto;
                result.textContent = 'Opening your mail client...';
                result.style.color = 'var(--accent)';
                
                // Fallback message
                setTimeout(function() { 
                    result.textContent = 'If your mail client didn\'t open, please email me directly at: tyagiafreen786@gmail.com'; 
                }, 2500);
            })
            .finally(function() {
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Clear result after 5 seconds
                setTimeout(() => {
                    result.textContent = '';
                }, 5000);
            });
        });
    }

    // Update active nav link on scroll
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Throttle scroll event for performance
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(updateActiveNavLink);
    });

    // Initial call
    updateActiveNavLink();
    
    console.log('Portfolio initialization complete');
});