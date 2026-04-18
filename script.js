window.addEventListener('load', function() {
    var loader = document.getElementById('loader');
    var loaderBar = document.getElementById('loader-bar');
    var loaderPercentage = document.getElementById('loader-percentage');
    
    var progress = 0;
    var interval = setInterval(function() {
        progress += Math.random() * 30;
        if (progress > 100) progress = 100;
        
        loaderBar.style.width = progress + '%';
        loaderPercentage.textContent = Math.floor(progress) + '%';
        
        if (progress === 100) {
            clearInterval(interval);
            setTimeout(function() {
                loader.classList.add('loader-hidden');
            }, 500);
        }
    }, 200);
});

var typingTexts = [
    "I am a Web Developer",
    "I build modern websites",
    "I create user experiences",
    "I love clean code"
];
var textIndex = 0;
var charIndex = 0;
var isDeleting = false;
var typingElement = document.getElementById('typing-text');

function type() {
    var currentText = typingTexts[textIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    var typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

setTimeout(type, 1000);

var mobileMenuBtn = document.getElementById('mobile-menu-btn');
var mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', function() {
    mobileMenu.classList.toggle('hidden');
});

var mobileLinks = mobileMenu.querySelectorAll('a');
for (var i = 0; i < mobileLinks.length; i++) {
    mobileLinks[i].addEventListener('click', function() {
        mobileMenu.classList.add('hidden');
    });
}

var navbar = document.getElementById('navbar');
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('py-2');
        navbar.classList.remove('py-4');
    } else {
        navbar.classList.add('py-4');
        navbar.classList.remove('py-2');
    }
});

var sections = document.querySelectorAll('section');
var navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', function() {
    var current = '';
    for (var i = 0; i < sections.length; i++) {
        var section = sections[i];
        var sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    }

    for (var j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove('active');
        if (navLinks[j].getAttribute('href').slice(1) === current) {
            navLinks[j].classList.add('active');
        }
    }
});

var revealElements = document.querySelectorAll('.reveal');

var revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            var skillsSection = entry.target.closest('#skills');
            if (skillsSection) {
                var progressBars = entry.target.querySelectorAll('.progress-bar');
                for (var k = 0; k < progressBars.length; k++) {
                    (function(bar) {
                        var width = bar.getAttribute('data-width');
                        setTimeout(function() {
                            bar.style.width = width;
                        }, 200);
                    })(progressBars[k]);
                }
            }
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

for (var m = 0; m < revealElements.length; m++) {
    revealObserver.observe(revealElements[m]);
}

var anchorLinks = document.querySelectorAll('a[href^="#"]');
for (var n = 0; n < anchorLinks.length; n++) {
    anchorLinks[n].addEventListener('click', function(e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

var contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var toast = document.createElement('div');
    toast.className = 'fixed bottom-8 right-8 glass-strong px-6 py-4 rounded-2xl flex items-center space-x-3 z-50 transform translate-y-20 opacity-0 transition-all duration-300';
    toast.innerHTML = '<i class="fas fa-check-circle text-accent-cyan text-xl"></i><div><p class="font-semibold text-white">Message Sent!</p><p class="text-sm text-gray-400">I\'ll get back to you soon.</p></div>';
    
    document.body.appendChild(toast);
    
    setTimeout(function() {
        toast.classList.remove('translate-y-20', 'opacity-0');
    }, 100);
    
    setTimeout(function() {
        toast.classList.add('translate-y-20', 'opacity-0');
        setTimeout(function() {
            toast.remove();
        }, 300);
    }, 3000);
    
    contactForm.reset();
});