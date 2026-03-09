/**
 * Button Component
 * Creates reusable styled calculator buttons.
 */

/**
 * Create a button element.
 * @param {string} label - Button display text
 * @param {string} type - Button type: 'number', 'operator', 'action', 'equals', 'memory'
 * @param {Function} onClick - Click handler
 * @returns {HTMLButtonElement}
 */
export function createButton(label, type, onClick) {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.className = `calc-btn calc-btn--${type}`;
    btn.id = `btn-${label.replace(/[^a-zA-Z0-9]/g, '_')}`;
    btn.setAttribute('data-value', label);
    btn.setAttribute('data-type', type);

    btn.addEventListener('click', () => {
        // Tactile press animation
        btn.classList.add('calc-btn--pressed');
        setTimeout(() => btn.classList.remove('calc-btn--pressed'), 150);
        onClick(label);
    });

    return btn;
}
