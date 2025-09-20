class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.messagesList = document.getElementById('messagesList');
        this.messageCount = document.getElementById('messageCount');
        this.successMessage = document.getElementById('successMessage');
        
        this.validationTimers = {};
        this.messages = this.loadMessages();
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderMessages();
    }

    bindEvents() {
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation with debouncing
        const inputs = ['name', 'email', 'message'];
        inputs.forEach(inputId => {
            const input = document.getElementById(inputId);
            input.addEventListener('input', (e) => this.debouncedValidation(e, inputId));
            input.addEventListener('blur', (e) => this.validateField(e.target, inputId));
        });
    }

    debouncedValidation(event, fieldName) {
        // Clear existing timer
        if (this.validationTimers[fieldName]) {
            clearTimeout(this.validationTimers[fieldName]);
        }
        
        // Set new timer for 300ms delay
        this.validationTimers[fieldName] = setTimeout(() => {
            this.validateField(event.target, fieldName);
        }, 300);
    }

    validateField(field, fieldName) {
        const value = field.value.trim();
        const errorElement = document.getElementById(`${fieldName}Error`);
        let isValid = true;
        let errorMessage = '';

        switch (fieldName) {
            case 'name':
                if (value.length < 2) {
                    isValid = false;
                    errorMessage = 'Name must be at least 2 characters long';
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address';
                }
                break;
            case 'message':
                if (value.length < 10) {
                    isValid = false;
                    errorMessage = 'Message must be at least 10 characters long';
                }
                break;
        }

        // Update UI
        if (isValid) {
            field.classList.remove('error');
            errorElement.classList.remove('show');
            errorElement.textContent = '';
        } else {
            field.classList.add('error');
            errorElement.classList.add('show');
            errorElement.textContent = errorMessage;
        }

        return isValid;
    }

    validateForm() {
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const messageField = document.getElementById('message');

        const isNameValid = this.validateField(nameField, 'name');
        const isEmailValid = this.validateField(emailField, 'email');
        const isMessageValid = this.validateField(messageField, 'message');

        return isNameValid && isEmailValid && isMessageValid;
    }

    handleSubmit(event) {
        event.preventDefault();
        
        if (!this.validateForm()) {
            return;
        }

        const formData = new FormData(this.form);
        const message = {
            id: Date.now(),
            name: formData.get('name').trim(),
            email: formData.get('email').trim(),
            message: formData.get('message').trim(),
            timestamp: new Date().toISOString()
        };

        this.addMessage(message);
        this.showSuccessMessage();
        this.form.reset();
        
        // Clear any validation errors
        document.querySelectorAll('.error').forEach(field => field.classList.remove('error'));
        document.querySelectorAll('.error-message').forEach(error => {
            error.classList.remove('show');
            error.textContent = '';
        });
    }

    addMessage(message) {
        this.messages.unshift(message); // Add to beginning
        this.saveMessages();
        this.renderMessages();
    }

    deleteMessage(messageId) {
        this.messages = this.messages.filter(msg => msg.id !== messageId);
        this.saveMessages();
        this.renderMessages();
    }

    saveMessages() {
        try {
            localStorage.setItem('contactMessages', JSON.stringify(this.messages));
        } catch (error) {
            console.error('Error saving messages to localStorage:', error);
            // Could show user notification about storage error
        }
    }

    loadMessages() {
        try {
            const stored = localStorage.getItem('contactMessages');
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading messages from localStorage:', error);
            return [];
        }
    }

    renderMessages() {
        this.messageCount.textContent = this.messages.length;
        
        if (this.messages.length === 0) {
            this.messagesList.innerHTML = '<div class="empty-state">No messages yet</div>';
            return;
        }

        this.messagesList.innerHTML = this.messages.map(message => `
            <div class="message-item">
                <div class="message-header">
                    <div>
                        <span class="message-from">From: ${this.escapeHtml(message.name)}</span>
                        <span class="message-email">(${this.escapeHtml(message.email)})</span>
                    </div>
                    <button class="delete-btn" data-id="${message.id}">Delete</button>
                </div>
                <div class="message-content">${this.escapeHtml(message.message)}</div>
                <div class="message-timestamp">Sent: ${this.formatTimestamp(message.timestamp)}</div>
            </div>
        `).join('');

        // Add event delegation for delete buttons
        this.messagesList.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) {
                const messageId = parseInt(e.target.getAttribute('data-id'));
                this.deleteMessage(messageId);
            }
        });
    }

    showSuccessMessage() {
        this.successMessage.textContent = 'Message sent successfully!';
        this.successMessage.classList.add('show');
        
        setTimeout(() => {
            this.successMessage.classList.remove('show');
        }, 3000);
    }

    formatTimestamp(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the contact form when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ContactForm();
});
