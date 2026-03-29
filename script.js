// ===========================
//  Petal & Bloom - Main JS
// ===========================

// --- Mobile Nav Toggle ---
function initNav() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            navMenu.classList.toggle('open');
        });

        // Close menu when a link is clicked
        navMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navMenu.classList.remove('open');
            });
        });
    }
}

// --- Mark active nav link based on current page ---
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(function (link) {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
}

// --- FAQ Accordion ---
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (!question || !answer) return;

        question.addEventListener('click', function () {
            const isOpen = item.classList.contains('open');

            // Close all
            faqItems.forEach(function (i) {
                i.classList.remove('open');
                const a = i.querySelector('.faq-answer');
                if (a) a.style.maxHeight = null;
            });

            // Open clicked one if it was closed
            if (!isOpen) {
                item.classList.add('open');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
}

// --- Gallery Filter ---
function initGallery() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            // Update active button
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(function (item) {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// --- Lightbox ---
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxEmoji = document.getElementById('lightbox-emoji');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');

    if (!lightbox) return;

    galleryItems.forEach(function (item) {
        item.addEventListener('click', function () {
            const emoji = item.querySelector('.gallery-thumb').textContent.trim();
            const title = item.querySelector('.gallery-caption h4').textContent;
            const desc = item.querySelector('.gallery-caption p').textContent;

            lightboxEmoji.textContent = emoji;
            lightboxTitle.textContent = title;
            lightboxDesc.textContent = desc;
            lightbox.classList.add('show');
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', function () {
            lightbox.classList.remove('show');
        });
    }

    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('show');
        }
    });
}

// --- Contact Form ---
function initContactForm() {
    const form = document.getElementById('contact-form');
    const msg = document.getElementById('form-message');

    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = form.querySelector('[name="name"]').value.trim();
        const email = form.querySelector('[name="email"]').value.trim();
        const message = form.querySelector('[name="message"]').value.trim();

        if (!name || !email || !message) {
            if (msg) {
                msg.textContent = 'Please fill in all fields.';
                msg.style.display = 'block';
                msg.style.color = '#c0392b';
            }
            return;
        }

        // Simulate form submission
        if (msg) {
            msg.textContent = '🌸 Thank you, ' + name + '! We will get back to you soon.';
            msg.style.display = 'block';
            msg.style.color = 'var(--green-mid)';
        }
        form.reset();
    });
}

// --- Run on page load ---
document.addEventListener('DOMContentLoaded', function () {
    initNav();
    setActiveNav();
    initFAQ();
    initGallery();
    initLightbox();
    initContactForm();
});