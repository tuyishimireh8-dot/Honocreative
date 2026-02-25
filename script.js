/**
 * HONOCREATIVITY - LUXURY EVENT DECOR WEBSITE
 * Professional JavaScript for full interactivity
 */

// ============================================
// 1. NAVBAR SCROLL BEHAVIOR
// ============================================

const navbar = document.querySelector('.navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile hamburger menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ============================================
// 2. SMOOTH SCROLL TO SECTION
// ============================================

function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ============================================
// 3. FADE-IN ANIMATIONS ON SCROLL
// ============================================

const fadeInElements = document.querySelectorAll('.fade-in');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observerCallback = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            fadeInObserver.unobserve(entry.target);
        }
    });
};

const fadeInObserver = new IntersectionObserver(observerCallback, observerOptions);

fadeInElements.forEach(element => {
    fadeInObserver.observe(element);
});

// ============================================
// 4. ANIMATED COUNTERS
// ============================================

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // based on 60fps
    let current = 0;

    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.counter');
            counters.forEach(counter => animateCounter(counter));
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const whyUsSection = document.getElementById('why-us');
if (whyUsSection) {
    counterObserver.observe(whyUsSection);
}

// ============================================
// 5. GALLERY LIGHTBOX
// ============================================

const API_URL = 'http://localhost:5000/api';
let galleryImages = [];

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');

function openLightbox(index) {
    if (galleryImages.length > 0) {
        // API images loaded
        if (index >= 0 && index < galleryImages.length) {
            lightboxImage.src = galleryImages[index].imageUrl;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    } else {
        // Fallback: use local image paths from gallery items
        const galleryItems = document.querySelectorAll('.gallery-item');
        if (index >= 0 && index < galleryItems.length) {
            const img = galleryItems[index].querySelector('img');
            if (img) {
                lightboxImage.src = img.src;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }
    }
}

function openLightboxByImage(index) {
    openLightbox(index);
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// Load gallery images from API
async function loadGalleryImages() {
    try {
        const response = await fetch(`${API_URL}/images`);
        if (response.ok) {
            const data = await response.json();
            if (Array.isArray(data) && data.length > 0) {
                galleryImages = data;
                displayGalleryImages(true); // true = clear existing and display API images
            } else {
                console.log('No images from API, using local gallery');
                displayGalleryImages(false); // false = keep existing images
            }
        }
    } catch (error) {
        // Fallback to default images if API fails
        console.log('API call failed, using local gallery. Error:', error.message);
        displayGalleryImages(false);
    }
}

function displayGalleryImages(clearExisting = false) {
    const galleryContainer = document.querySelector('.gallery-grid');
    if (!galleryContainer) return;

    // If API images available, clear existing and show API images
    if (clearExisting) {
        galleryContainer.innerHTML = '';
        
        if (galleryImages.length === 0) {
            galleryContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No images available</p>';
            return;
        }

        galleryImages.forEach((image, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item fade-in';
            galleryItem.innerHTML = `
                <div class="gallery-image-wrapper">
                    <img src="${image.imageUrl}" alt="${image.title}" onclick="openLightboxByImage(${index})">
                    <div class="gallery-overlay">
                        <button class="gallery-btn" onclick="openLightboxByImage(${index})">
                            <i class="fas fa-search-plus"></i> View
                        </button>
                    </div>
                </div>
                <div class="gallery-info">
                    <h3>${image.title}</h3>
                    <p>${image.category}</p>
                </div>
            `;
            galleryContainer.appendChild(galleryItem);
        });
    }
    // Otherwise keep existing local images
}

// ============================================
// 6. BOOKING FORM WITH API INTEGRATION
// ============================================

const bookingForm = document.getElementById('bookingForm');
const successMessage = document.getElementById('successMessage');
const bookingError = document.getElementById('bookingError');

// Districts for each province in Rwanda
const districtsByProvince = {
    'Kigali': ['Gasabo', 'Kicukiro', 'Nyarugenge'],
    'Eastern': ['Bugesera', 'Gatsibo', 'Ngoma', 'Kayonza'],
    'Western': ['Karongi', 'Nyung\'we', 'Nyabihu', 'Nyamasheke', 'Rusizi'],
    'Northern': ['Burera', 'Gakenke', 'Gicumbi', 'Musanze'],
    'Southern': ['Gisagara', 'Huye', 'Nyamagabe', 'Nyaruguru']
};

function updateDistricts() {
    const provinceSelect = document.getElementById('province');
    const districtSelect = document.getElementById('district');
    const selectedProvince = provinceSelect.value;

    // Clear existing options
    districtSelect.innerHTML = '<option value="">Select a district</option>';

    if (selectedProvince && districtsByProvince[selectedProvince]) {
        const districts = districtsByProvince[selectedProvince];
        districts.forEach(district => {
            const option = document.createElement('option');
            option.value = district;
            option.textContent = district;
            districtSelect.appendChild(option);
        });
    }

    // Reset district selection
    districtSelect.value = '';
}

if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Hide any previous error messages
        if (bookingError) {
            bookingError.style.display = 'none';
        }

        // Get form data
        const fullName = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const eventType = document.getElementById('eventType').value;
        const eventDate = document.getElementById('eventDate').value;
        const province = document.getElementById('province').value;
        const district = document.getElementById('district').value;
        const budget = document.getElementById('budget').value.trim();
        const specialRequest = document.getElementById('specialRequest').value.trim();

        // Validate inputs
        if (!fullName || !phone || !eventType || !eventDate || !province || !district || !budget) {
            if (bookingError) {
                bookingError.textContent = 'Please fill in all required fields';
                bookingError.style.display = 'block';
            }
            return;
        }

        // Disable submit button
        const submitBtn = document.getElementById('submitBtn');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';
        }

        try {
            // Submit to API
            const response = await fetch(`${API_URL}/bookings`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fullName,
                    phone,
                    eventType,
                    eventDate,
                    province,
                    district,
                    budget,
                    specialRequest
                })
            });

            const responseData = await response.json();

            if (response.ok) {
                // Format WhatsApp message
                const message = `Hello Honocreativity,

I would like to book your event decoration services.

*Booking Details:*
📝 Name: ${fullName}
📱 Phone: ${phone}
🎉 Event Type: ${eventType}
📅 Date: ${new Date(eventDate).toLocaleDateString('en-US')}
📍 Location: ${district}, ${province}
💰 Budget: RWF ${budget}
${specialRequest ? `✨ Special Requests: ${specialRequest}` : ''}

Please confirm the booking and let me know the next steps.

Thank you!`;

                const encodedMessage = encodeURIComponent(message);
                const whatsappUrl = `https://wa.me/250790668251?text=${encodedMessage}`;

                // Show success message
                bookingForm.style.display = 'none';
                if (successMessage) {
                    successMessage.style.display = 'block';
                }

                // Open WhatsApp after a short delay
                setTimeout(() => {
                    window.open(whatsappUrl, '_blank');
                }, 800);

                // Reset form after user closes WhatsApp
                setTimeout(() => {
                    resetForm();
                }, 2000);

                // Load updated booking count
                loadBookingStats();
            } else {
                const errorMsg = responseData.message || 'Failed to submit booking. Please try again.';
                if (bookingError) {
                    bookingError.textContent = errorMsg;
                    bookingError.style.display = 'block';
                }
            }
        } catch (error) {
            console.error('Error submitting booking:', error);
            if (bookingError) {
                bookingError.textContent = 'Error submitting booking. Please check your internet connection and try again.';
                bookingError.style.display = 'block';
            }
        } finally {
            // Re-enable submit button
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Booking Request';
            }
        }
    });
}

function resetForm() {
    if (bookingForm && successMessage) {
        bookingForm.reset();
        bookingForm.style.display = 'block';
        successMessage.style.display = 'none';
        // Reset district dropdown
        updateDistricts();
        window.scrollTo({ top: document.getElementById('booking').offsetTop - 100, behavior: 'smooth' });
    }
}

// ============================================
// 7. BACK TO TOP BUTTON
// ============================================

const backToTopButton = document.getElementById('backToTop');

if (backToTopButton) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ============================================
// 8. PARALLAX EFFECT FOR HERO
// ============================================

window.addEventListener('scroll', () => {
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        const scrollPosition = window.scrollY;
        heroBackground.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// ============================================
// 9. SERVICE CARD HOVER EFFECTS
// ============================================

const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '1';
    });

    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '0';
    });
});

// ============================================
// 10. SMOOTH PAGE LOAD ANIMATION
// ============================================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ============================================
// 11. SERVICE BUTTON RIPPLE EFFECT
// ============================================

document.querySelectorAll('.btn-gold').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// ============================================
// 12. CONTACT BUTTONS
// ============================================

// Floating WhatsApp button already has href in HTML
// Phone button already uses tel: protocol in HTML

// ============================================
// 13. LAZY LOADING FOR IMAGES
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// 14. FORM VALIDATION
// ============================================

const phoneInput = document.getElementById('phone');
const budgetInput = document.getElementById('budget');

if (phoneInput) {
    phoneInput.addEventListener('change', function() {
        // Validate Rwanda phone number format
        if (this.value && !this.value.match(/^(\+?250|0)(7|2)[0-9]{8}$/)) {
            this.style.borderColor = '#ff6b6b';
        } else {
            this.style.borderColor = '';
        }
    });
}

if (budgetInput) {
    budgetInput.addEventListener('input', function() {
        // Format as currency
        if (this.value) {
            this.value = this.value.replace(/\D/g, '');
        }
    });
}

// ============================================
// 15. LOAD DATA FROM API
// ============================================

async function loadBookingStats() {
    try {
        const response = await fetch(`${API_URL}/bookings/count`);
        if (response.ok) {
            const data = await response.json();
            const counterElement = document.querySelector('[data-target]');
            if (counterElement && data.count !== undefined) {
                counterElement.dataset.target = data.count;
                animateCounter(counterElement);
            }
        }
    } catch (error) {
        console.log('Could not load booking stats from API');
    }
}

// ============================================
// 16. INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all animations when DOM is ready
    console.log('Honocreativity website loaded successfully!');

    // Add body opacity for smooth load
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.5s ease-out';
    }, 100);

    // Load gallery images from API
    loadGalleryImages();

    // Load booking statistics
    loadBookingStats();
});
