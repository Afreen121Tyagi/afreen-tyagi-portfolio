// Portfolio Initialization
document.addEventListener('DOMContentLoaded', function () {
    console.log('Portfolio loaded successfully');
    
    // ===== TYPED.JS FOR HEADLINE =====
    const headlineEl = document.getElementById('headline-toggle');
    if (headlineEl) {
        const originalText = headlineEl.textContent;
        headlineEl.textContent = '';
        
        console.log('Initializing headline typing effect...');
        
        new Typed('#headline-toggle', {
            strings: [originalText],
            typeSpeed: 60,
            backSpeed: 30,
            startDelay: 800,
            loop: true,
            showCursor: false,
            // cursorChar: '|',
            autoInsertCss: true,
            contentType: 'html',
            onComplete: function(self) {
                setTimeout(() => {
                    self.reset();
                }, 20000);
            }
        });
    }

    // Set year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // ===== MOBILE NAVIGATION TOGGLE =====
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

    // ===== SMOOTH SCROLLING =====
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

    // ===== THEME TOGGLE FUNCTIONALITY =====
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = themeBtn ? themeBtn.querySelector('.theme-icon') : null;
    
    // Check for saved theme or prefer-color-scheme
    function getPreferredTheme() {
        const savedTheme = localStorage.getItem('portfolio-theme');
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
            if (themeBtn) {
                themeBtn.setAttribute('aria-label', 'Switch to dark theme');
                themeBtn.title = 'Switch to dark theme';
            }
        } else {
            document.body.classList.remove('light');
            if (themeIcon) {
                themeIcon.className = 'bx bx-moon theme-icon';
            }
            if (themeBtn) {
                themeBtn.setAttribute('aria-label', 'Switch to light theme');
                themeBtn.title = 'Switch to light theme';
            }
        }
        
        localStorage.setItem('portfolio-theme', theme);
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
            if (!localStorage.getItem('portfolio-theme')) {
                applyTheme(e.matches ? 'light' : 'dark');
            }
        });
    }

    // ===== EMAILJS SETUP FOR CONTACT FORM =====
    // Initialize EmailJS with your Public Key
    (function() {
        // Load EmailJS SDK
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
        script.onload = function() {
            // Initialize EmailJS with your Public Key
            // Replace 'YOUR_PUBLIC_KEY' with your actual EmailJS public key
            emailjs.init('YOUR_PUBLIC_KEY');
            console.log('EmailJS initialized successfully');
        };
        document.head.appendChild(script);
    })();

    // ===== CONTACT FORM HANDLING WITH EMAILJS =====
    const form = document.getElementById('contact-form');
    const result = document.getElementById('form-result');
    
    if (form && result) {
        // Clear previous result messages
        result.className = 'form-result';
        result.innerHTML = '';
        
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                message: formData.get('message')
            };
            
            // Validate form
            if (!data.name || !data.email || !data.message) {
                showResult('Please fill in all required fields.', 'error');
                return;
            }
            
            if (data.name.length < 2) {
                showResult('Name should be at least 2 characters.', 'error');
                return;
            }
            
            if (data.message.length < 10) {
                showResult('Message should be at least 10 characters.', 'error');
                return;
            }
            
            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                showResult('Please enter a valid email address.', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            const originalHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Send email using EmailJS
            try {
                // Wait for EmailJS to be ready
                if (typeof emailjs === 'undefined') {
                    throw new Error('Email service is not ready yet. Please try again in a moment.');
                }
                
                // Send the email
                const response = await emailjs.send(
                    'service_7h5ej3q', // Replace with your EmailJS Service ID
                    'template_q1a8h0b', // Replace with your EmailJS Template ID
                    {
                        from_name: data.name,
                        from_email: data.email,
                        message: data.message,
                        to_email: 'tyagiafreen786@gmail.com', // Your email
                        reply_to: data.email,
                        subject: `Portfolio Contact from ${data.name}`
                    }
                );
                
                if (response.status === 200) {
                    showResult('Message sent successfully! I\'ll get back to you soon.', 'success');
                    form.reset();
                } else {
                    throw new Error('Failed to send message');
                }
            } catch (error) {
                console.error('EmailJS Error:', error);
                
                // Try alternative method using Formspree as fallback
                try {
                    const formspreeResponse = await fetch('https://formspree.io/f/mqazrqvn', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            name: data.name,
                            email: data.email,
                            message: data.message,
                            _subject: `Portfolio Contact from ${data.name}`
                        })
                    });
                    
                    if (formspreeResponse.ok) {
                        showResult('Message sent successfully! I\'ll get back to you soon.', 'success');
                        form.reset();
                    } else {
                        throw new Error('Formspree also failed');
                    }
                } catch (formspreeError) {
                    console.error('Formspree Error:', formspreeError);
                    
                    // Final fallback: Try direct POST to a simple endpoint
                    try {
                        const directResponse = await fetch('https://formsubmit.co/ajax/tyagiafreen786@gmail.com', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json'
                            },
                            body: JSON.stringify({
                                name: data.name,
                                email: data.email,
                                message: data.message,
                                _subject: `Portfolio Contact from ${data.name}`,
                                _template: 'table'
                            })
                        });
                        
                        if (directResponse.ok) {
                            showResult('Message sent successfully! I\'ll get back to you soon.', 'success');
                            form.reset();
                        } else {
                            throw new Error('All methods failed');
                        }
                    } catch (finalError) {
                        console.error('Final fallback error:', finalError);
                        showResult('Sorry, there was an error sending your message. Please try again later or email me directly at tyagiafreen786@gmail.com', 'error');
                    }
                }
            } finally {
                // Reset button
                submitBtn.innerHTML = originalHTML;
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
        
        // Helper function to show result messages
        function showResult(message, type = 'info') {
            result.className = `form-result ${type}`;
            result.innerHTML = message;
            result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // Clear success messages after 8 seconds
            if (type === 'success') {
                setTimeout(() => {
                    result.className = 'form-result';
                    result.innerHTML = '';
                }, 8000);
            }
        }
    }

    // ===== ACTIVE NAV LINK ON SCROLL =====
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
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