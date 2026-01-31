// Typed.js for small headline (if desired)
document.addEventListener('DOMContentLoaded', function () {
    try{
        new Typed('.lead', {
            strings: ['AI/ML Engineer', 'LLMs & NLP', 'Research & Production ML'],
            typeSpeed: 60,
            backSpeed: 35,
            backDelay: 1400,
            loop: true,
            attr: null,
            bindInputFocusEvents: false,
        });
    }catch(e){/* typed may not load */}

    // Set year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile nav toggle
    var navToggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('nav');
    navToggle && navToggle.addEventListener('click', function () {
        if (nav.style.display === 'flex') nav.style.display = '';
        else nav.style.display = 'flex';
    });

    // Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({behavior: 'smooth', block: 'start'});
                // hide mobile nav after click
                if (window.innerWidth < 900 && nav) nav.style.display = '';
            }
        });
    });

    // Theme toggle (persist in localStorage)
    var themeBtn = document.getElementById('theme-toggle');
    var root = document.documentElement;
    function applyTheme(theme){
        if(theme === 'light'){document.body.classList.add('light'); themeBtn.innerHTML = "<i class='bx bx-sun'></i>"}
        else {document.body.classList.remove('light'); themeBtn.innerHTML = "<i class='bx bx-moon'></i>"}
        localStorage.setItem('site-theme', theme);
    }
    var saved = localStorage.getItem('site-theme') || 'dark';
    applyTheme(saved);
    themeBtn && themeBtn.addEventListener('click', function(){
        var next = document.body.classList.contains('light') ? 'dark' : 'light';
        applyTheme(next);
    });

    // Contact form handling (opens mailto as fallback)
    var form = document.getElementById('contact-form');
    var result = document.getElementById('form-result');
    form && form.addEventListener('submit', function(e){
        e.preventDefault();
        var data = new FormData(form);
        var name = data.get('name');
        var email = data.get('email');
        var message = data.get('message');

        // Try to POST to backend endpoint first
        fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: name, email: email, message: message })
        }).then(function(res){
            if(!res.ok) throw new Error('Network response was not ok');
            return res.json();
        }).then(function(json){
            result.textContent = json.message || 'Message sent — thank you!';
            form.reset();
        }).catch(function(){
            // fallback to mailto
            var subject = encodeURIComponent('Portfolio inquiry from ' + name);
            var body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
            var mailto = 'mailto:you@example.com?subject=' + subject + '&body=' + body;
            window.location.href = mailto;
            result.textContent = 'Opening your mail client...';
            setTimeout(function(){ result.textContent = 'If your mail client did not open, email: you@example.com'; }, 2500);
        });
    });

});