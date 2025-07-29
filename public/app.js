// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show error message
function showError(form, message) {
    const existingError = form.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    error.style.cssText = `
        color: #dc2626;
        font-size: 14px;
        margin-top: 8px;
        font-weight: 500;
        text-align: center;
        background: rgba(254, 226, 226, 0.9);
        padding: 8px 16px;
        border-radius: 999px;
        animation: shake 0.3s ease;
    `;
    form.appendChild(error);
    
    setTimeout(() => error.remove(), 5000);
}

// Handle signup form submission
function handleSignup(e) {
    e.preventDefault();
    
    const form = e.target;
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    const button = form.querySelector('button');
    const buttonText = button.querySelector('.button-text');
    const originalText = buttonText.textContent;
    
    // Validate email
    if (!email) {
        showError(form, 'Please enter your email address');
        emailInput.focus();
        return;
    }
    
    if (!validateEmail(email)) {
        showError(form, 'Please enter a valid email address');
        emailInput.focus();
        return;
    }
    
    // Check for disposable email domains
    const disposableDomains = ['tempmail', 'throwaway', 'guerrilla', '10minute'];
    const emailDomain = email.split('@')[1].toLowerCase();
    if (disposableDomains.some(domain => emailDomain.includes(domain))) {
        showError(form, 'Please use a permanent email address');
        emailInput.focus();
        return;
    }
    
    // Show loading state
    buttonText.innerHTML = '<span class="loading"></span>';
    button.disabled = true;
    emailInput.disabled = true;
    
    // Simulate API call (replace with actual API integration later)
    setTimeout(() => {
        // Reset form
        form.reset();
        button.disabled = false;
        emailInput.disabled = false;
        buttonText.textContent = originalText;
        
        // Show success message
        const successMsg = document.getElementById('success-message');
        successMsg.classList.add('show');
        
        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 4000);
    }, 1000);
}

// Add real-time validation feedback
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('input[type="email"]').forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.style.boxShadow = '0 0 0 3px rgba(220, 38, 38, 0.2)';
            } else {
                this.style.boxShadow = '';
            }
        });
        
        input.addEventListener('input', function() {
            this.style.boxShadow = '';
            const existingError = this.closest('form').querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
        });
    });
});