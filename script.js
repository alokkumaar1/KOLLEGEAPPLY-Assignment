// Your actual Pipedream URLs
const PIPEDREAM_ENDPOINT = 'https://eocp2ff32b9g81x.m.pipedream.net';
const FEES_API = 'https://eowb72cpsyvmdri.m.pipedream.net';
const COURSES_API = 'https://eopato4d57qbxnl.m.pipedream.net';

// Form submission handler
document.getElementById('leadForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    const messageDiv = document.getElementById('formMessage');
    
    // Basic validation
    const phone = formData.get('phone');
    if (!/^\d{10}$/.test(phone)) {
        showMessage('Please enter a valid 10-digit phone number', 'error');
        return;
    }
    
    if (!formData.get('consent')) {
        showMessage('Please provide consent to be contacted', 'error');
        return;
    }
    
    // Disable submit button
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
    
    try {
        const response = await fetch(PIPEDREAM_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(Object.fromEntries(formData))
        });
        
        if (response.ok) {
            showMessage('Thank you! Your application has been submitted successfully. We will contact you soon.', 'success');
            form.reset();
        } else {
            throw new Error('Submission failed');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Sorry, there was an error submitting your form. Please try again.', 'error');
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Submit Application';
    }
});

// Modal functions
function openModal() {
    const modal = document.getElementById('feeModal');
    modal.style.display = 'block';
    loadFeeData();
}

function closeModal() {
    const modal = document.getElementById('feeModal');
    modal.style.display = 'none';
}

async function loadFeeData() {
    try {
        const response = await fetch(FEES_API);
        const feeData = await response.json();
        displayFeeData(feeData);
    } catch (error) {
        console.error('Error loading fee data:', error);
        document.getElementById('feeContent').innerHTML = 
            '<p>Unable to load fee structure. Please try again later.</p>';
    }
}

function displayFeeData(feeData) {
    const feeContent = document.getElementById('feeContent');
    let html = '<div class="fee-structure">';
    
    for (const [course, fee] of Object.entries(feeData.fees)) {
        html += `
            <div class="fee-item">
                <h3>${course}</h3>
                <p>Annual Fee: ₹${fee.toLocaleString()}</p>
                <p>Total 4-year Cost: ₹${(fee * 4).toLocaleString()}</p>
            </div>
        `;
    }
    
    html += '</div>';
    feeContent.innerHTML = html;
}

// Utility functions
function showMessage(message, type) {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.textContent = message;
    messageDiv.className = `form-message ${type}`;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

function scrollToForm() {
    document.getElementById('apply').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function downloadBrochure() {
    // Create a simple text file as brochure
    const brochureContent = 'Tech Innovation University Brochure\n\nWelcome to TIU...';
    const blob = new Blob([brochureContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tiu-brochure.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('feeModal');
    if (event.target === modal) {
        closeModal();
    }
}