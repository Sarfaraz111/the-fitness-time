// The Fitness Time Gym - Luxury Premium Brand JS Code

// Trainer Data
const trainers = [
    {
        name: "Ahmed Khan",
        specialty: "Strength & Muscle Building",
        image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=600",
        experience: "10+ Years",
        certifications: ["ISSA Certified", "Advanced Strength Training", "IFBB Pro Trainer"],
        bio: "Ahmed is a world-class strength coach specializing in muscle building and powerlifting. With over 10 years of experience, he has transformed hundreds of bodies."
    },
    {
        name: "Sara Ali",
        specialty: "Women Fitness & Cardio",
        image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=600",
        experience: "8+ Years",
        certifications: ["ACE Certified Trainer", "Women's Fitness Specialist (NASM)", "Cardio Nutritionist"],
        bio: "Sara is dedicated to helping women achieve their fitness goals through personalized cardio and strength programs designed specifically for women."
    },
    {
        name: "Hassan Malik",
        specialty: "Weight Loss Program",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=600",
        experience: "9+ Years",
        certifications: ["NASM Certified Personal Trainer", "Sports Nutrition Specialist (ISSN)"],
        bio: "Hassan specializes in weight loss transformations combining high-intensity training with nutrition coaching for rapid and sustainable results."
    },
    {
        name: "Fatima Khan",
        specialty: "Yoga & Flexibility",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600",
        experience: "7+ Years",
        certifications: ["Yoga Alliance RYT-500", "Pilates Academy Specialist", "Mindfulness Coach"],
        bio: "Fatima brings mindfulness and flexibility training to create holistic fitness programs that improve mobility and mental wellness."
    }
];

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Animate hamburger to X
        const spans = hamburger.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// BMI Calculator
function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;

    const bmiValueEl = document.getElementById('bmiValue');
    const bmiCategoryEl = document.getElementById('bmiCategory');
    const bmiResultEl = document.getElementById('bmiResult');
    const bmiAdviceEl = document.getElementById('bmiAdvice');

    if (weight && height && age) {
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        let category = '';
        let badgeColor = '';
        let adviceText = '';

        if (bmi < 18.5) {
            category = 'Underweight';
            badgeColor = '#3a86ff'; // Blue
            adviceText = 'Your BMI indicates you are underweight. We recommend our **Muscle Building** program with a structured calorie surplus plan.';
        } else if (bmi < 25) {
            category = 'Normal Weight';
            badgeColor = '#25D366'; // Premium Green
            adviceText = 'Fantastic! You have a healthy BMI. Maintain your physique and boost endurance with our **Cardio & Strength Training** programs.';
        } else if (bmi < 30) {
            category = 'Overweight';
            badgeColor = '#ffb703'; // Amber
            adviceText = 'Your BMI is in the overweight range. Our customized **Weight Loss** and HIIT programs can help you burn fat and build lean muscle.';
        } else {
            category = 'Obese';
            badgeColor = '#FF1E27'; // Crimson Red
            adviceText = 'Your BMI is in the obese category. Start your recovery safely with our **Personal Training** sessions for focused guidance and injury prevention.';
        }

        if (bmiValueEl && bmiCategoryEl && bmiResultEl) {
            bmiValueEl.textContent = bmi.toFixed(1);
            bmiCategoryEl.textContent = category;
            bmiCategoryEl.style.backgroundColor = badgeColor;
            bmiCategoryEl.style.color = '#FFFFFF';
            if (bmiAdviceEl) {
                bmiAdviceEl.innerHTML = adviceText;
            }
            bmiResultEl.style.display = 'flex';
            
            // Scroll result into view smoothly
            bmiResultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
}

// WhatsApp Dynamic Message Compiler for Inquiries
const targetWhatsAppNumber = "923322291966"; // Official The Fitness Time Gym Number

function inquireMembership(plan) {
    const planTypeInput = document.getElementById('planType');
    const planTypeDisplayInput = document.getElementById('planTypeDisplay');
    const joinModal = document.getElementById('joinModal');

    if (planTypeInput) planTypeInput.value = plan;
    if (planTypeDisplayInput) planTypeDisplayInput.value = plan + " Plan";

    if (joinModal) {
        joinModal.style.display = 'flex';
    }
}

function submitInquiry(event) {
    event.preventDefault();
    const form = event.target;
    
    // Get fields depending on home page layout or subpage layout
    const nameInput = form.querySelector('input[placeholder="Full Name"]') || form.querySelector('input[type="text"]');
    const emailInput = form.querySelector('input[placeholder="Email"]') || form.querySelector('input[type="email"]');
    const phoneInput = form.querySelector('input[placeholder="Phone Number"]') || form.querySelector('input[type="tel"]');
    
    // Plan values
    let plan = "General Inquiry";
    const planInput = document.getElementById('planType');
    const selectPlan = form.querySelector('select');
    if (planInput && planInput.value) {
        plan = planInput.value;
    } else if (selectPlan && selectPlan.value) {
        plan = selectPlan.value;
    }

    const messageTextarea = form.querySelector('textarea');
    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const msg = messageTextarea ? messageTextarea.value.trim() : '';

    // Create the WhatsApp message
    const waText = `Hello The Fitness Time Gym! I would like to inquire about membership.\n\n*Name:* ${name}\n*Email:* ${email}\n*Phone:* ${phone}\n*Plan Selected:* ${plan} Plan\n*Message:* ${msg}`;
    const encodedText = encodeURIComponent(waText);
    const waURL = `https://wa.me/${targetWhatsAppNumber}?text=${encodedText}`;

    // Open WhatsApp
    window.open(waURL, '_blank');

    // Reset and close
    form.reset();
    const joinModal = document.getElementById('joinModal');
    if (joinModal) {
        joinModal.style.display = 'none';
    }
}

// Trainer Modal Action
function openTrainerModal(index) {
    const trainer = trainers[index];
    const modalBody = document.getElementById('trainerModalBody');
    const trainerModal = document.getElementById('trainerModal');

    if (modalBody && trainerModal) {
        modalBody.innerHTML = `
            <div class="trainer-modal-body-grid">
                <div>
                    <img src="${trainer.image}" alt="${trainer.name}" class="trainer-modal-img">
                </div>
                <div class="trainer-meta-info">
                    <h2>${trainer.name}</h2>
                    <span class="specialty">${trainer.specialty}</span>
                    <hr style="border: 0; border-top: 1px solid #1E2228; margin: 10px 0;">
                    <ul>
                        <li><strong>Experience:</strong> ${trainer.experience}</li>
                        <li><strong>Certifications:</strong> ${trainer.certifications.join(', ')}</li>
                    </ul>
                    <p style="color: #9EA3AE; font-size: 14px; margin-top: 10px;">${trainer.bio}</p>
                    
                    <button class="btn btn-whatsapp" onclick="bookTrainerWhatsApp('${trainer.name}', '${trainer.specialty}')" style="margin-top: 25px; width: 100%;">
                        <i class="fab fa-whatsapp"></i> Book a Session
                    </button>
                </div>
            </div>
        `;
        trainerModal.style.display = 'flex';
    }
}

function bookTrainerWhatsApp(trainerName, specialty) {
    const text = `Hello The Fitness Time Gym! I would like to book a personal training session with *${trainerName}* for the *${specialty}* program. Please provide availability.`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${targetWhatsAppNumber}?text=${encodedText}`, '_blank');
}

// Image Lightbox for Gallery subpage
function openLightbox(element) {
    const img = element.closest('.gallery-item') ? element.closest('.gallery-item').querySelector('img') : null;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    if (img && lightbox && lightboxImage) {
        lightboxImage.src = img.src;
        lightbox.style.display = 'flex';
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) lightbox.style.display = 'none';
}

// FAQ Collapse Logic
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    if (faqItem) {
        // Close other FAQs
        const container = faqItem.closest('.faq-container');
        if (container) {
            container.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });
        }
        faqItem.classList.toggle('active');
    }
}

// Close Modals on click outside
window.addEventListener('click', (event) => {
    const joinModal = document.getElementById('joinModal');
    const trainerModal = document.getElementById('trainerModal');
    const lightbox = document.getElementById('lightbox');

    if (event.target === joinModal) {
        joinModal.style.display = 'none';
    }
    if (event.target === trainerModal) {
        trainerModal.style.display = 'none';
    }
    if (event.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

// Stats Reveal Counters
function initCounters() {
    const statsSection = document.querySelector('.hero-stats');
    if (!statsSection) return;

    let animated = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animateStats();
                animated = true;
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

function animateStats() {
    const counters = document.querySelectorAll('.stat-count');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const suffix = counter.getAttribute('data-suffix') || '';
        let count = 0;
        // Adjust speed depending on numbers
        const increment = Math.ceil(target / 80);
        const updateCount = () => {
            count += increment;
            if (count >= target) {
                counter.textContent = target + suffix;
            } else {
                counter.textContent = count + suffix;
                setTimeout(updateCount, 20);
            }
        };
        updateCount();
    });
}

// Before/After Sliders Activation
function initBeforeAfterSliders() {
    const sliders = document.querySelectorAll('.slider-input');
    sliders.forEach(slider => {
        const container = slider.parentElement;
        const afterImg = container.querySelector('.after-img');
        const divider = container.querySelector('.slider-divider');
        const button = container.querySelector('.slider-button');

        const move = (val) => {
            if (afterImg) afterImg.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
            if (divider) divider.style.left = `${val}%`;
            if (button) button.style.left = `${val}%`;
        };

        slider.addEventListener('input', function() {
            move(this.value);
        });

        // Init value
        move(50);
    });
}

// Sticky Join Button Scroll Reveal
function initStickyJoin() {
    const btn = document.getElementById('stickyJoinBtn');
    if (!btn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    });

    btn.addEventListener('click', () => {
        inquireMembership('Premium');
    });
}

// Scroll Navbar Style Switcher
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.style.padding = '12px 0';
            navbar.style.background = 'rgba(7, 8, 9, 0.96)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.background = 'rgba(7, 8, 9, 0.9)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Reveal elements on scroll
function initScrollReveal() {
    const elementsToReveal = document.querySelectorAll('.card-luxury, .trainer-card, .program-card, .pricing-card, .info-card');
    if (elementsToReveal.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elementsToReveal.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Hero Mouse Move Parallax
function initHeroParallax() {
    const hero = document.getElementById('home');
    if (!hero) return;

    hero.addEventListener('mousemove', (e) => {
        const width = hero.offsetWidth;
        const height = hero.offsetHeight;
        const rect = hero.getBoundingClientRect();
        // Mouse position relative to center of hero section (-0.5 to 0.5)
        const mouseX = ((e.clientX - rect.left) / width) - 0.5;
        const mouseY = ((e.clientY - rect.top) / height) - 0.5;

        hero.style.setProperty('--mx', mouseX.toFixed(3));
        hero.style.setProperty('--my', mouseY.toFixed(3));
    });

    hero.addEventListener('mouseleave', () => {
        hero.style.setProperty('--mx', '0');
        hero.style.setProperty('--my', '0');
    });
}

// 3D Rotating Carousel
function init3DCarousel() {
    const box = document.getElementById('slider3D');
    if (!box) return;

    const items = box.querySelectorAll('.slider-3d-item');
    const total = items.length;
    const angle = 360 / total;
    let index = 0;

    box.style.setProperty('--quantity', total);

    function rotate() {
        box.style.transform = `rotateX(-5deg) rotateY(${index * -angle}deg)`;
    }

    const prev = document.getElementById('prev3D');
    const next = document.getElementById('next3D');

    if (prev) {
        prev.addEventListener('click', () => {
            index--;
            rotate();
            resetAutoRotate();
        });
    }
    if (next) {
        next.addEventListener('click', () => {
            index++;
            rotate();
            resetAutoRotate();
        });
    }

    // Auto rotate every 3.5 seconds
    let autoTimer = setInterval(() => {
        index++;
        rotate();
    }, 3500);

    function resetAutoRotate() {
        clearInterval(autoTimer);
        autoTimer = setInterval(() => {
            index++;
            rotate();
        }, 5000);
    }

    // Drag support
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    const container = box.parentElement;

    container.addEventListener('mousedown', (e) => {
        startX = e.clientX;
        isDragging = true;
        box.style.animation = 'none';
        clearInterval(autoTimer);
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        currentX = e.clientX;
        const diffX = currentX - startX;
        const rotationChange = (diffX / window.innerWidth) * 120;
        box.style.transform = `rotateX(-5deg) rotateY(${index * -angle + rotationChange}deg)`;
    });

    window.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        const diffX = currentX - startX;
        const rotationChange = (diffX / window.innerWidth) * 120;
        const itemShift = Math.round(rotationChange / angle);
        index -= itemShift;
        rotate();
        resetAutoRotate();
    });

    // Touch support for mobile devices
    container.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        box.style.animation = 'none';
        clearInterval(autoTimer);
    });

    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
        const diffX = currentX - startX;
        const rotationChange = (diffX / window.innerWidth) * 120;
        box.style.transform = `rotateX(-5deg) rotateY(${index * -angle + rotationChange}deg)`;
    });

    window.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;
        const diffX = currentX - startX;
        const rotationChange = (diffX / window.innerWidth) * 120;
        const itemShift = Math.round(rotationChange / angle);
        index -= itemShift;
        rotate();
        resetAutoRotate();
    });
}

// Page initialization
document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initStickyJoin();
    initBeforeAfterSliders();
    initCounters();
    initScrollReveal();
    initHeroParallax();
    init3DCarousel();

    // Swiper slider for client testimonials/transformations on index page
    if (typeof Swiper !== 'undefined') {
        new Swiper('.mySwiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            autoplay: {
                delay: 6000,
                disableOnInteraction: false,
            },
            speed: 800
        });
    }
});
