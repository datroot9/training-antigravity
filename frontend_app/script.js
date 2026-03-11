/**
 * Frontend Showcase Script
 * Implements Theme Toggling, Intersection Observers, Forms, and Modals.
 * Follows clean coding principles: Specific naming, Early returns.
 */

document.addEventListener('DOMContentLoaded', () => {
    initialize_theme_toggle();
    initialize_scroll_animations();
    initialize_modal_logic();
    initialize_form_validation();
});

/**
 * Handles Dark/Light mode switching
 */
function initialize_theme_toggle() {
    const theme_btn = document.getElementById('theme-toggle');
    const icon_sun = document.getElementById('icon-sun');
    const icon_moon = document.getElementById('icon-moon');
    const html_el = document.documentElement;

    if (!theme_btn || !icon_sun || !icon_moon) {
        return; // Early return if elements are missing
    }

    theme_btn.addEventListener('click', () => {
        const current_theme = html_el.getAttribute('data-theme');
        const new_theme = current_theme === 'dark' ? 'light' : 'dark';

        // Apply new theme
        html_el.setAttribute('data-theme', new_theme);

        // Toggle icons
        if (new_theme === 'dark') {
            icon_sun.classList.add('hidden');
            icon_moon.classList.remove('hidden');
        } else {
            icon_sun.classList.remove('hidden');
            icon_moon.classList.add('hidden');
        }
    });
}

/**
 * Triggers entrance animations when elements scroll into view.
 */
function initialize_scroll_animations() {
    const animated_elements = document.querySelectorAll('.scroll-animate');

    if (animated_elements.length === 0) {
        return;
    }

    const observer_options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% is visible
    };

    const intersection_callback = (entries, observer) => {
        for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animated to keep it visible
                observer.unobserve(entry.target);
            }
        }
    };

    const target_observer = new IntersectionObserver(intersection_callback, observer_options);

    animated_elements.forEach((element) => {
        target_observer.observe(element);
    });
}

/**
 * Controls Modal logic (Open, Close, Click Outside)
 */
function initialize_modal_logic() {
    const modal = document.getElementById('demo-modal');
    const open_btn = document.getElementById('open-modal-btn');
    const close_btn = document.getElementById('close-modal-btn');
    const confirm_btn = document.getElementById('confirm-modal-btn');

    if (!modal || !open_btn || !close_btn || !confirm_btn) {
        return;
    }

    const show_modal = () => {
        modal.classList.remove('hidden');
        // Small delay to ensure display:block applies before opacity transition
        requestAnimationFrame(() => {
            modal.classList.add('active');
        });
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    };

    const hide_modal = () => {
        modal.classList.remove('active');
        // Wait for CSS transition to finish before hiding
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }, 200); // 200ms matches --transition-fast
    };

    open_btn.addEventListener('click', show_modal);
    close_btn.addEventListener('click', hide_modal);
    confirm_btn.addEventListener('click', hide_modal);

    // Close on backdrop click (de Morgan: !(not modal) becomes modal)
    modal.addEventListener('click', (event) => {
        const is_content_click = event.target.closest('.modal-content') !== null;
        if (!is_content_click) {
            hide_modal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            hide_modal();
        }
    });
}

/**
 * Validates the newsletter subscription form
 */
function initialize_form_validation() {
    const form = document.getElementById('newsletter-form');
    const email_input = document.getElementById('email_input');
    
    if (!form || !email_input) {
        return;
    }

    const input_group = email_input.closest('.input-group');

    // Simple regex for email validation
    const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validate_email = () => {
        const email_value = email_input.value.trim();
        const is_valid = email_regex.test(email_value);

        if (is_valid) {
            input_group.classList.remove('invalid');
            return true;
        } else {
            input_group.classList.add('invalid');
            return false;
        }
    };

    // Live validation on typing
    email_input.addEventListener('input', () => {
        // Only validate if it was already marked invalid (better UX)
        if (input_group.classList.contains('invalid')) {
            validate_email();
        }
    });

    // Validate on submit
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent page reload
        
        const is_email_valid = validate_email();
        
        if (is_email_valid) {
            // Simulate successful submission
            const subscribe_btn = form.querySelector('button[type="submit"]');
            const original_text = subscribe_btn.textContent;
            
            subscribe_btn.textContent = 'Subscribed!';
            subscribe_btn.classList.add('btn-success');
            email_input.value = '';
            
            setTimeout(() => {
                subscribe_btn.textContent = original_text;
                subscribe_btn.classList.remove('btn-success');
            }, 3000);
        }
    });
}
