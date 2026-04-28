// Course Data
const courses = [
    {
        id: 1,
        title: "English Fundamentals",
        category: "fundamental",
        description: "Master reading, writing, and communication skills",
        students: 45000,
        duration: "8 weeks"
    },
    {
        id: 2,
        title: "Digital Marketing",
        category: "vocational",
        description: "Learn modern marketing techniques and social media strategy",
        students: 32000,
        duration: "6 weeks"
    },
    {
        id: 3,
        title: "Basic Mathematics",
        category: "fundamental",
        description: "Build strong math foundations from beginner to advanced",
        students: 67000,
        duration: "10 weeks"
    },
    {
        id: 4,
        title: "Web Development",
        category: "vocational",
        description: "Create websites with HTML, CSS, and JavaScript",
        students: 28000,
        duration: "12 weeks"
    },
    {
        id: 5,
        title: "Adult Literacy Program",
        category: "adult",
        description: "Comprehensive literacy program for adult learners",
        students: 15000,
        duration: "16 weeks"
    },
    {
        id: 6,
        title: "Science Fundamentals",
        category: "fundamental",
        description: "Explore physics, chemistry, and biology basics",
        students: 41000,
        duration: "12 weeks"
    },
    {
        id: 7,
        title: "Professional Skills",
        category: "adult",
        description: "Soft skills and professional development training",
        students: 22000,
        duration: "8 weeks"
    },
    {
        id: 8,
        title: "Data Science Basics",
        category: "vocational",
        description: "Introduction to data analysis and visualization",
        students: 19000,
        duration: "10 weeks"
    },
    {
        id: 9,
        title: "History & Culture",
        category: "fundamental",
        description: "Learn about diverse cultures and historical events",
        students: 24000,
        duration: "8 weeks"
    }
];

// Initialize courses on page load
document.addEventListener('DOMContentLoaded', function() {
    renderCourses('all');
    animateCounters();
    setupEventListeners();
});

// Render courses based on filter
function renderCourses(category) {
    const coursesGrid = document.getElementById('coursesGrid');
    let filteredCourses = courses;

    if (category !== 'all') {
        filteredCourses = courses.filter(course => course.category === category);
    }

    coursesGrid.innerHTML = filteredCourses.map(course => `
        <div class="course-card">
            <div class="course-header">
                <div class="course-title">${course.title}</div>
            </div>
            <div class="course-body">
                <span class="course-category">${capitalizeFirst(course.category)}</span>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <span>👥 ${course.students.toLocaleString()} students</span>
                    <span>⏱️ ${course.duration}</span>
                </div>
                <button class="course-btn" onclick="enrollCourse('${course.title}')">Enroll Now</button>
            </div>
        </div>
    `).join('');
}

// Filter courses
function filterCourses(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Render filtered courses
    renderCourses(category);
}

// Switch tabs
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName).classList.add('active');

    // Add active class to clicked button
    event.target.classList.add('active');
}

// Toggle barrier details
function toggleDetail(element) {
    const detail = element.querySelector('.barrier-detail');
    if (detail.style.display === 'none') {
        detail.style.display = 'block';
        element.style.borderColor = 'var(--primary-color)';
    } else {
        detail.style.display = 'none';
        element.style.borderColor = 'transparent';
    }
}

// Modal functions
function openModal(modalType) {
    const modalId = modalType === 'signup' ? 'signupModal' : 'volunteerModal';
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalType) {
    const modalId = modalType === 'signup' ? 'signupModal' : 'volunteerModal';
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const signupModal = document.getElementById('signupModal');
    const volunteerModal = document.getElementById('volunteerModal');

    if (event.target === signupModal) {
        signupModal.style.display = 'none';
    }
    if (event.target === volunteerModal) {
        volunteerModal.style.display = 'none';
    }
}

// Handle signup form
function handleSignup(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    showSuccessMessage('Welcome! Check your email to start learning.');
    closeModal('signup');
    event.target.reset();
}

// Handle volunteer form
function handleVolunteer(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    showSuccessMessage('Thank you for applying! We\'ll review your application soon.');
    closeModal('volunteer');
    event.target.reset();
}

// Show success message
function showSuccessMessage(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10B981, #059669);
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
        z-index: 2000;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Enroll course
function enrollCourse(courseName) {
    showSuccessMessage(`Successfully enrolled in ${courseName}!`);
}

// Animate counters
function animateCounters() {
    const counters = document.querySelectorAll('.impact-counter');
    const speed = 2000; // Duration in milliseconds

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / (speed / 16); // 60fps

        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = formatNumber(Math.floor(current));
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = formatNumber(target);
            }
        };

        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && current === 0) {
                updateCounter();
            }
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

// Format numbers with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Setup event listeners
function setupEventListeners() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Add keyboard support for modals
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            document.getElementById('signupModal').style.display = 'none';
            document.getElementById('volunteerModal').style.display = 'none';
        }
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards for animation
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.stat-card, .feature-card, .course-card, .resource-card').forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
});

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Responsive menu toggle (for mobile)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

// Preload images for better performance
function preloadImages() {
    const images = [
        'https://images.unsplash.com/photo-1427504494785-1a4daea5f3d5?w=500',
        'https://images.unsplash.com/photo-1516321318423-f06f70570ec0?w=500'
    ];

    images.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Call preload on page load
window.addEventListener('load', preloadImages);

// Track user engagement (optional analytics)
function trackEvent(eventName, data = {}) {
    console.log(`Event: ${eventName}`, data);
    // In a real app, you would send this to an analytics service
}

// Track course enrollment
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('course-btn')) {
        const courseTitle = e.target.closest('.course-card').querySelector('.course-title').textContent;
        trackEvent('course_enrollment', { course: courseTitle });
    }
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        renderCourses,
        filterCourses,
        switchTab,
        toggleDetail,
        openModal,
        closeModal,
        handleSignup,
        handleVolunteer,
        formatNumber,
        capitalizeFirst
    };
}
