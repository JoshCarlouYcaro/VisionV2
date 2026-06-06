// --- HEADER SCROLL EFFECT ---
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// --- CAROUSEL LOGIC ---
const track = document.getElementById('carouselTrack');
const slides = Array.from(track.children);
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const dotsContainer = document.getElementById('carouselDots');
let currentIndex = 0;

// 1. Gawan ng DOTS (Bubbles) ang bawat slide
slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if(index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
        currentIndex = index;
        updateCarouselPosition();
    });
    dotsContainer.appendChild(dot);
});

function getSlideWidth() {
    return slides[0].getBoundingClientRect().width;
}

function updateCarouselPosition() {
    const slideWidth = getSlideWidth();
    
    // Check kung mobile o desktop (kung 767px pababa)
    const isMobile = window.innerWidth <= 767;

if (isMobile) {
    const trackContainer = document.querySelector('.carousel-track-container');

    trackContainer.scrollTo({
        left: currentIndex * slideWidth,
        behavior: 'smooth'
    });

    } else {
        // Sa desktop, gagamit tayo ng transform gaya ng dati.
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }
    
    // Height Adjustment
    const activeSlide = slides[currentIndex];
    const container = document.querySelector('.carousel-track-container');
   window.addEventListener('load', () => {
    updateCarouselPosition();
});
    
    // Update Buttons (Desktop)
    if (prevBtn && nextBtn) {
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === slides.length - 1;
    }

    // Update Dots (Mobile/Desktop)
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
}

// Swipe detection para sa Mobile (Gamit ang scroll event)
const trackContainer = document.querySelector('.carousel-track-container');

trackContainer.addEventListener('scroll', () => {
    const slideWidth = getSlideWidth();

    currentIndex = Math.round(
        trackContainer.scrollLeft / slideWidth
    );

    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
});

// Button Events
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (currentIndex < slides.length - 1) {
            currentIndex++;
            updateCarouselPosition();
        }
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarouselPosition();
        }
    });
}

// --- OTHER FUNCTIONS ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

function toggleMenu() {
    const overlay = document.getElementById("mobile-menu-overlay");
    overlay.style.width = (overlay.style.width === "100%") ? "0%" : "100%";
}
const modal = document.querySelector(".promo-modal");
const modalImg = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDescription");

document.querySelectorAll(".expand-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        modalImg.src = btn.dataset.image;
        modalTitle.textContent = btn.dataset.title;
        modalDesc.textContent = btn.dataset.description;

        modal.classList.add("active");
        document.body.style.overflow = "hidden";

    });

});

document.querySelector(".close-modal")
.addEventListener("click", () => {

    modal.classList.remove("active");
    document.body.style.overflow = "";

});

modal.addEventListener("click", e => {

    if(e.target === modal){

        modal.classList.remove("active");
        document.body.style.overflow = "";

    }

});
document.addEventListener('DOMContentLoaded', () => {

    const feedbackImages = document.querySelectorAll('.feedback-image');
    const feedbackModal = document.getElementById('feedbackModal');
    const modalImage = document.getElementById('modalImage');

    if (!feedbackModal || !modalImage) return;

    // Open Modal
    feedbackImages.forEach(img => {
img.addEventListener('click', () => {
    console.log("Image clicked! Source is: ", img.src); // Check mo sa Console kung may lumalabas
    modalImage.src = img.src;
    feedbackModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});
    });

    // Close kapag click sa background
    feedbackModal.addEventListener('click', (e) => {
        if (e.target === feedbackModal) {
            closeModal();
        }
    });

    // Close gamit ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && feedbackModal.classList.contains('active')) {
            closeModal();
        }
    });

    function closeModal() {
        feedbackModal.classList.remove('active');
        document.body.style.overflow = '';
    }

});
const category = document.getElementById('formCategory');
const dynamicFields = document.getElementById('dynamicFields');

category.addEventListener('change', function () {
    const val = this.value;
    dynamicFields.innerHTML = ''; // Reset fields

    if (val === 'investor') {
        dynamicFields.innerHTML = `
            <select name="Investor Type" class="input-field" required>
                <option value="">Select Investor Type</option>
                <option>Angel Investor</option>
                <option>Diamond Clan</option>
            </select>
            <div class="form-row">
                <input type="text" name="First Name" class="input-field" placeholder="First Name *" required>
                <input type="text" name="Last Name" class="input-field" placeholder="Last Name *" required>
            </div>
            <input type="tel" name="Mobile Number" class="input-field" placeholder="Mobile Number *" required>
            <input type="email" name="Email Address" class="input-field" placeholder="Email Address *" required>
            <textarea name="Message" class="input-field" placeholder="Your Message/Inquiry"></textarea>
        `;
    } 
    else if (val === 'services') {
        dynamicFields.innerHTML = `
            <select id="serviceType" name="Service Type" class="input-field" required>
                <option value="">Select Service Type</option>
                <option value="self">For The Self</option>
                <option value="others">For Others</option>
            </select>
            <div id="serviceFields"></div>
        `;
        document.getElementById('serviceType').addEventListener('change', updateServiceFields);
    } 
    else if (val === 'consultation') {
        dynamicFields.innerHTML = `
            <select name="Consultation Type" class="input-field" required>
                <option value="">Select Consultation</option>
                <option>Life Consultation</option>
                <option>Love Consultation</option>
                <option>Spiritual Consultation</option>
                <option>Astrology Consultation</option>
            </select>
            <input type="text" name="Full Name" class="input-field" placeholder="Full Name *" required>
            <div class="form-row">
                <div class="input-group">
                    <label>Birth Date</label>
                    <input type="date" name="Birth Date" class="input-field" required>
                </div>
                <div class="input-group">
                    <label>Birth Time</label>
                    <input type="time" name="Birth Time" class="input-field" required>
                </div>
            </div>
            <input type="text" name="Birth Place" class="input-field" placeholder="Birth Place *" required>
            <input type="email" name="Email Address" class="input-field" placeholder="Email Address *" required>
        `;
    }
});

function updateServiceFields() {
    const serviceFields = document.getElementById('serviceFields');
    const type = this.value;

    if (type === 'self') {
        serviceFields.innerHTML = `
            <input type="text" name="Full Name" class="input-field" placeholder="Full Name *" required>
            <div class="form-row">
                <div class="input-group">
                    <label>Birth Date</label>
                    <input type="date" name="Birth Date" class="input-field" required>
                </div>
                <div class="input-group">
                    <label>Birth Time</label>
                    <input type="time" name="Birth Time" class="input-field" required>
                </div>
            </div>
            <input type="text" name="Birth Place" class="input-field" placeholder="Birth Place *" required>
            <input type="email" name="Email Address" class="input-field" placeholder="Email Address *" required>
        `;
    } else if (type === 'others') {
        serviceFields.innerHTML = `
            <input type="text" name="Requester's Name" class="input-field" placeholder="Your Full Name *" required>
            <input type="text" name="Person's Full Name" class="input-field" placeholder="Person's Full Name *" required>
            <div class="form-row">
                <div class="input-group">
                    <label>Birth Date</label>
                    <input type="date" name="Birth Date" class="input-field" required>
                </div>
                <div class="input-group">
                    <label>Birth Time</label>
                    <input type="time" name="Birth Time" class="input-field" required>
                </div>
            </div>
            <input type="text" name="Birth Place" class="input-field" placeholder="Birth Place *" required>
            <input type="email" name="Email Address" class="input-field" placeholder="Email Address *" required>
        `;
    }
}