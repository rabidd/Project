// Custom Modal System
const Modal = {
    // Show alert modal
    alert: function(message, title = 'Notice', type = 'info') {
        return new Promise((resolve) => {
            const modal = this._createModal({
                title: title,
                message: message,
                type: type,
                buttons: [
                    { text: 'OK', class: 'modal-btn-primary', callback: () => resolve(true) }
                ]
            });
            document.body.appendChild(modal);
            this._animateIn(modal);
        });
    },

    // Show success modal
    success: function(message, title = 'Success') {
        return this.alert(message, title, 'success');
    },

    // Show error modal
    error: function(message, title = 'Error') {
        return this.alert(message, title, 'error');
    },

    // Show warning modal
    warning: function(message, title = 'Warning') {
        return this.alert(message, title, 'warning');
    },

    // Show confirm modal
    confirm: function(message, title = 'Confirm', options = {}) {
        return new Promise((resolve) => {
            const confirmText = options.confirmText || 'Confirm';
            const cancelText = options.cancelText || 'Cancel';
            const type = options.type || 'warning';
            const confirmClass = options.danger ? 'modal-btn-danger' : 'modal-btn-primary';

            const modal = this._createModal({
                title: title,
                message: message,
                type: type,
                buttons: [
                    { text: cancelText, class: 'modal-btn-secondary', callback: () => resolve(false) },
                    { text: confirmText, class: confirmClass, callback: () => resolve(true) }
                ]
            });
            document.body.appendChild(modal);
            this._animateIn(modal);
        });
    },

    // Create modal DOM structure
    _createModal: function(config) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';

        const iconMap = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };

        overlay.innerHTML = `
            <div class="modal-box">
                <div class="modal-header">
                    <div class="modal-icon ${config.type}">
                        ${iconMap[config.type] || 'ℹ'}
                    </div>
                    <h3 class="modal-title">${config.title}</h3>
                </div>
                <div class="modal-body">
                    ${config.message}
                </div>
                <div class="modal-footer">
                    ${config.buttons.map((btn, index) => `
                        <button class="modal-btn ${btn.class}" data-index="${index}">
                            ${btn.text}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        // Add click handlers
        const buttons = overlay.querySelectorAll('.modal-btn');
        buttons.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                config.buttons[index].callback();
                this._close(overlay);
            });
        });

        // Close on overlay click
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                if (config.buttons.length === 1) {
                    config.buttons[0].callback();
                }
                this._close(overlay);
            }
        });

        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                if (config.buttons.length === 1) {
                    config.buttons[0].callback();
                } else {
                    config.buttons[0].callback(); // Cancel on Escape
                }
                this._close(overlay);
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);

        return overlay;
    },

    // Animate modal in
    _animateIn: function(modal) {
        setTimeout(() => {
            const box = modal.querySelector('.modal-box');
            if (box) {
                box.style.animation = 'slideUp 0.3s ease';
            }
        }, 10);
    },

    // Close modal with animation
    _close: function(modal) {
        modal.style.animation = 'fadeOut 0.2s ease';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 200);
    }
};

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
