const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !isExpanded);
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
});

const navLinks = document.querySelectorAll('.nav-list a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.pageYOffset > 100);
});

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(faq => {
            faq.classList.remove('active');
            faq.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
        if (!isActive) {
            item.classList.add('active');
            question.setAttribute('aria-expanded', 'true');
        }
    });
});

const quoteForm = document.getElementById('quoteForm');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const nameError = document.getElementById('nameError');
const phoneError = document.getElementById('phoneError');
const thankYouMessage = document.getElementById('thankYouMessage');

phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 10) value = value.slice(0, 10);
    if (value.length >= 6) {
        value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6);
    } else if (value.length >= 3) {
        value = value.slice(0, 3) + '-' + value.slice(3);
    }
    e.target.value = value;
});

quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    nameError.textContent = '';
    phoneError.textContent = '';
    let isValid = true;
    
    const nameValue = nameInput.value.trim();
    if (nameValue === '') {
        nameError.textContent = 'Please enter your name';
        isValid = false;
        nameInput.focus();
    }
    
    const phoneValue = phoneInput.value.replace(/\D/g, '');
    if (phoneValue.length !== 10) {
        phoneError.textContent = 'Please enter a valid 10-digit phone number';
        isValid = false;
        if (nameValue !== '') phoneInput.focus();
    }
    
    if (isValid) {
        quoteForm.style.display = 'none';
        thankYouMessage.classList.add('show');
        setTimeout(() => {
            quoteForm.reset();
            quoteForm.style.display = 'block';
            thankYouMessage.classList.remove('show');
        }, 5000);
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - 70;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    });
});

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.about-image, .about-content, .section-title, .service-card, .feature, .area-card, .faq-item, .form-wrapper').forEach(el => observer.observe(el));

const heroQuoteBtn = document.querySelector('.hero .btn-primary');
if (heroQuoteBtn) {
    heroQuoteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const form = document.getElementById('contact');
        const offsetPosition = form.getBoundingClientRect().top + window.pageYOffset - 70;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    });
}

document.querySelectorAll('.call-btn, .hero .btn-secondary').forEach(btn => {
    btn.addEventListener('click', () => {
        window.location.href = 'tel:555-010-5520';
    });
});
