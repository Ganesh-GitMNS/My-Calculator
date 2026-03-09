/**
 * Keypad Component
 * Grid layout of calculator buttons.
 */

import { createButton } from './Button.js';

/**
 * Create the calculator keypad.
 * @param {object} handlers - Object with handler functions:
 *   { onDigit, onOperator, onEquals, onClear, onDelete, onDot, onMemory }
 * @returns {HTMLElement}
 */
export function createKeypad(handlers) {
    const keypad = document.createElement('div');
    keypad.className = 'calc-keypad';
    keypad.id = 'calculator-keypad';

    // Define button layout: [label, type]
    const layout = [
        // Row 1 - Memory & actions
        ['M+', 'memory'], ['M-', 'memory'], ['MR', 'memory'], ['MC', 'memory'],
        // Row 2 - Clear, delete, operators
        ['C', 'action'], ['⌫', 'action'], ['%', 'operator'], ['/', 'operator'],
        // Row 3 - Numbers
        ['7', 'number'], ['8', 'number'], ['9', 'number'], ['*', 'operator'],
        // Row 4
        ['4', 'number'], ['5', 'number'], ['6', 'number'], ['-', 'operator'],
        // Row 5
        ['1', 'number'], ['2', 'number'], ['3', 'number'], ['+', 'operator'],
        // Row 6
        ['±', 'action'], ['0', 'number'], ['.', 'number'], ['=', 'equals'],
    ];

    layout.forEach(([label, type]) => {
        const handler = getHandler(label, type, handlers);
        const btn = createButton(label, type, handler);

        // Special span for zero button (not needed for this grid but could be)
        keypad.appendChild(btn);
    });

    return keypad;
}

/**
 * Get the appropriate handler function for a button.
 * @param {string} label
 * @param {string} type
 * @param {object} handlers
 * @returns {Function}
 */
function getHandler(label, type, handlers) {
    switch (label) {
        case 'C': return () => handlers.onClear();
        case '⌫': return () => handlers.onDelete();
        case '=': return () => handlers.onEquals();
        case '.': return () => handlers.onDot();
        case '±': return () => handlers.onNegate();
        case '%': return () => handlers.onPercent();
        case 'M+': return () => handlers.onMemory('add');
        case 'M-': return () => handlers.onMemory('sub');
        case 'MR': return () => handlers.onMemory('recall');
        case 'MC': return () => handlers.onMemory('clear');
        default:
            if (type === 'operator') return () => handlers.onOperator(label);
            return () => handlers.onDigit(label);
    }
}
