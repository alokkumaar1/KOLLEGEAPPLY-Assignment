// Pipedream API Endpoints
const PIPEDREAM_ENDPOINT = 'https://eocp2ff32b9g81x.m.pipedream.net';
const FEES_API = './api/fees.json';
const COURSES_API = './api/courses.json';

// Get university name from page title
function getUniversityName() {
    const title = document.title;
    if (title.includes('Tech Innovation')) return 'TIU';
    if (title.includes('Global Business')) return 'GBI';
    return 'University';
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('leadForm');
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const submitButton = form.querySelector('button[type="submit"]');
            
            // Enhanced validation
            const phone = formData.get('phone');
            if (!/^\d{10}$/.test(phone)) {
                showMessage('Please enter a valid 10-digit Indian phone number', 'error');
                return;
            }
            
            const email = formData.get('email');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showMessage('Please enter a valid email address', 'error');
                return;
            }
            
            if (!formData.get('consent')) {
                showMessage('Please provide consent to be contacted by the university', 'error');
                return;
            }
            
            // Disable submit button
            submitButton.disabled = true;
            submitButton.textContent = 'Submitting...';
            submitButton.style.opacity = '0.7';
            
            try {
                const data = {
                    fullName: formData.get('fullName'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    state: formData.get('state'),
                    course: formData.get('course'),
                    intakeYear: formData.get('intakeYear'),
                    consent: formData.get('consent') ? 'Yes' : 'No',
                    university: getUniversityName(),
                    timestamp: new Date().toISOString()
                };
                
                const response = await fetch(PIPEDREAM_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                if (response.ok || response.status === 200) {
                    showMessage('✅ Thank you! Your application has been submitted successfully. Our team will contact you soon.', 'success');
                    form.reset();
                    // Scroll to message
                    setTimeout(() => {
                        document.getElementById('formMessage').scrollIntoView({ 
                            behavior: 'smooth', 
                            block: 'nearest' 
                        });
                    }, 100);
                } else {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
            } catch (error) {
                console.error('Error:', error);
                showMessage('⚠️ Sorry, there was an error submitting your form. Please check your connection and try again.', 'error');
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = 'Submit Application';
                submitButton.style.opacity = '1';
            }
        });
    }
    
    // Add navbar scroll effect
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Initialize scroll animations
    initializeScrollAnimations();
});

// Modal functions
function openModal() {
    const modal = document.getElementById('feeModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        loadFeeData();
    }
}

function closeModal() {
    const modal = document.getElementById('feeModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

async function loadFeeData() {
    const feeContent = document.getElementById('feeContent');
    if (!feeContent) return;
    
    feeContent.innerHTML = '<div class="loading-spinner">Loading fee structure...</div>';
    
    // Check if we're running from file:// protocol (local file)
    const isLocalFile = window.location.protocol === 'file:';
    
    // Determine base path based on current location
    const currentPath = window.location.pathname;
    const basePath = currentPath.substring(0, currentPath.lastIndexOf('/') + 1);
    
    // Try multiple path options to handle different deployment scenarios
    const possiblePaths = [
        './api/fees.json',
        'api/fees.json',
        basePath + 'api/fees.json',
        '/api/fees.json',
        '../api/fees.json'
    ];
    
    let feeData = null;
    let lastError = null;
    
    // If running from file:// protocol, browsers block fetch - use fallback immediately
    if (isLocalFile) {
        console.log('Running from local file, using fallback data');
        // Use fallback data directly for file:// protocol
    } else {
        // Try each path until one works
        for (const path of possiblePaths) {
            try {
                const response = await fetch(path, {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json',
                    },
                });
                if (response.ok) {
                    feeData = await response.json();
                    console.log('Successfully loaded fee data from:', path);
                    break; // Success, exit loop
                }
            } catch (error) {
                lastError = error;
                console.log('Failed to load from:', path, error.message);
                continue; // Try next path
            }
        }
    }
    
    if (feeData) {
        displayFeeData(feeData);
    } else {
        // If all paths failed, use fallback data
        console.log('Using fallback fee data');
        
        // Fallback: Use hardcoded fee data if API fails
        const fallbackData = {
            fees: [
                {
                    course: "B.Tech Computer Science",
                    annualFee: 250000,
                    duration: 4,
                    feeRange: { min: 225000, max: 275000 }
                },
                {
                    course: "B.Tech Mechanical Engineering",
                    annualFee: 220000,
                    duration: 4,
                    feeRange: { min: 198000, max: 242000 }
                },
                {
                    course: "B.Tech Electronics & Communication",
                    annualFee: 230000,
                    duration: 4,
                    feeRange: { min: 207000, max: 253000 }
                },
                {
                    course: "B.Tech Civil Engineering",
                    annualFee: 200000,
                    duration: 4,
                    feeRange: { min: 180000, max: 220000 }
                },
                {
                    course: "MBA - Finance",
                    annualFee: 350000,
                    duration: 2,
                    feeRange: { min: 315000, max: 385000 }
                },
                {
                    course: "MBA - Marketing",
                    annualFee: 340000,
                    duration: 2,
                    feeRange: { min: 306000, max: 374000 }
                },
                {
                    course: "MBA - Human Resources",
                    annualFee: 320000,
                    duration: 2,
                    feeRange: { min: 288000, max: 352000 }
                },
                {
                    course: "BBA",
                    annualFee: 180000,
                    duration: 3,
                    feeRange: { min: 162000, max: 198000 }
                },
                {
                    course: "MCA",
                    annualFee: 200000,
                    duration: 2,
                    feeRange: { min: 180000, max: 220000 }
                },
                {
                    course: "M.Tech Computer Science",
                    annualFee: 280000,
                    duration: 2,
                    feeRange: { min: 252000, max: 308000 }
                },
                {
                    course: "MBA - International Business",
                    annualFee: 360000,
                    duration: 2,
                    feeRange: { min: 324000, max: 396000 }
                },
                {
                    course: "MBA - Operations",
                    annualFee: 330000,
                    duration: 2,
                    feeRange: { min: 297000, max: 363000 }
                }
            ],
            note: "Fees are subject to change. Additional charges may apply for hostel, library, and other facilities. Scholarships available for meritorious students.",
            lastUpdated: "2024-01-15"
        };
        
        displayFeeData(fallbackData);
    }
}

function displayFeeData(feeData) {
    const feeContent = document.getElementById('feeContent');
    if (!feeContent) return;
    
    let html = '<div class="fee-structure">';
    
    // Handle different JSON structures
    const fees = feeData.fees || feeData;
    
    if (Array.isArray(fees)) {
        fees.forEach(item => {
            const courseName = item.course || item.name;
            const annualFee = item.annualFee || item.fee || item.amount;
            const duration = item.duration || 4;
            
            // Use feeRange from JSON API if available, otherwise calculate
            let minFee, maxFee;
            if (item.feeRange && item.feeRange.min && item.feeRange.max) {
                // Use dynamic fee range from JSON/API
                minFee = item.feeRange.min;
                maxFee = item.feeRange.max;
            } else {
                // Fallback: Calculate fee range if not provided
                minFee = Math.floor(annualFee * 0.9);
                maxFee = Math.floor(annualFee * 1.1);
            }
            
            // Calculate total fee range
            const totalMinFee = minFee * duration;
            const totalMaxFee = maxFee * duration;
            
            html += `
                <div class="fee-item">
                    <h3>${courseName}</h3>
                    <div class="fee-details">
                        <p><strong>Annual Fee Range:</strong> ₹${minFee.toLocaleString('en-IN')} - ₹${maxFee.toLocaleString('en-IN')}</p>
                        <p><strong>Duration:</strong> ${duration} Years</p>
                        <p class="total-fee"><strong>Total Fee Range:</strong> ₹${totalMinFee.toLocaleString('en-IN')} - ₹${totalMaxFee.toLocaleString('en-IN')}</p>
                    </div>
                </div>
            `;
        });
    } else {
        // Object structure
        for (const [course, fee] of Object.entries(fees)) {
            const annualFee = typeof fee === 'object' ? (fee.annualFee || fee.fee || fee.amount) : fee;
            const duration = typeof fee === 'object' ? (fee.duration || 4) : 4;
            
            // Use feeRange from JSON API if available
            let minFee, maxFee;
            if (typeof fee === 'object' && fee.feeRange && fee.feeRange.min && fee.feeRange.max) {
                // Use dynamic fee range from JSON/API
                minFee = fee.feeRange.min;
                maxFee = fee.feeRange.max;
            } else {
                // Fallback: Calculate fee range if not provided
                minFee = Math.floor(annualFee * 0.9);
                maxFee = Math.floor(annualFee * 1.1);
            }
            
            // Calculate total fee range
            const totalMinFee = minFee * duration;
            const totalMaxFee = maxFee * duration;
            
            html += `
                <div class="fee-item">
                    <h3>${course}</h3>
                    <div class="fee-details">
                        <p><strong>Annual Fee Range:</strong> ₹${minFee.toLocaleString('en-IN')} - ₹${maxFee.toLocaleString('en-IN')}</p>
                        <p><strong>Duration:</strong> ${duration} Years</p>
                        <p class="total-fee"><strong>Total Fee Range:</strong> ₹${totalMinFee.toLocaleString('en-IN')} - ₹${totalMaxFee.toLocaleString('en-IN')}</p>
                    </div>
                </div>
            `;
        }
    }
    
    if (feeData.note) {
        html += `<p style="margin-top: 1.5rem; padding: 1rem; background: #fff3cd; border-radius: 8px; color: #856404; font-size: 0.9rem;"><strong>Note:</strong> ${feeData.note}</p>`;
    }
    
    if (feeData.lastUpdated) {
        html += `<p style="margin-top: 0.5rem; padding: 0.5rem; text-align: center; color: #666; font-size: 0.85rem;"><em>Last Updated: ${feeData.lastUpdated}</em></p>`;
    }
    
    html += '</div>';
    feeContent.innerHTML = html;
}

// Utility functions
function showMessage(message, type) {
    const messageDiv = document.getElementById('formMessage');
    if (!messageDiv) return;
    
    messageDiv.textContent = message;
    messageDiv.className = `form-message ${type}`;
    messageDiv.style.display = 'block';
    messageDiv.style.animation = 'slideIn 0.3s ease-out';
    
    // Auto-hide after 6 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 300);
    }, 6000);
}

function scrollToForm() {
    const formSection = document.getElementById('apply');
    if (formSection) {
        formSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function downloadBrochure() {
    const universityName = getUniversityName();
    const universityFullName = universityName === 'TIU' ? 'Tech Innovation University' : 'Global Business Institute';
    
    const brochureContent = `
${universityFullName} - Information Brochure

Welcome to ${universityFullName}!

This brochure contains comprehensive information about our programs, facilities, and admission process.

PROGRAMS OFFERED:
${universityName === 'TIU' ? 
`- B.Tech Computer Science
- B.Tech Mechanical Engineering
- B.Tech Electronics & Communication
- B.Tech Civil Engineering
- MBA (Finance, Marketing, HR)
- BBA
- MCA
- M.Tech Computer Science` :
`- MBA - Finance
- MBA - Marketing
- MBA - Human Resources
- MBA - International Business
- MBA - Operations
- BBA`}

FACILITIES:
- Modern Classrooms and Labs
- Central Library with Digital Resources
- Hostel Facilities
- Sports Complex
- Cafeteria
- Medical Center
- Transportation

ADMISSION PROCESS:
1. Fill online application form
2. Submit required documents
3. Appear for entrance exam/interview
4. Receive admission offer
5. Complete fee payment

For more details, please visit our website or contact our admissions office.

Contact Information:
Email: admissions@${universityName.toLowerCase()}.edu.in
Phone: +91-XXXXXXXXXX

Thank you for your interest!
    `.trim();
    
    const blob = new Blob([brochureContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${universityName.toLowerCase()}-brochure.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showMessage('📥 Brochure download started!', 'success');
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('feeModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Account for fixed navbar
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for animation
    document.querySelectorAll('.section, .course-card, .stat-item, .facility-card, .placement-stat').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Phone number formatting
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            // Remove non-numeric characters
            let value = e.target.value.replace(/\D/g, '');
            // Limit to 10 digits
            if (value.length > 10) {
                value = value.slice(0, 10);
            }
            e.target.value = value;
        });
    }
});

// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    
    if (navMenu && hamburger) {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }
}

// Close mobile menu when clicking on a link
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navMenu = document.getElementById('navMenu');
            const hamburger = document.getElementById('hamburger');
            if (navMenu && hamburger) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
});
