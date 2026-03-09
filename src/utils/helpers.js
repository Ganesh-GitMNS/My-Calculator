/**
 * Helper Utilities Module
 */

/**
 * Format a number for display with locale-aware separators.
 * Limits decimal places to avoid floating point display issues.
 * @param {number|string} value
 * @returns {string}
 */
export function formatNumber(value) {
    if (typeof value === 'string') return value; // error messages pass through

    if (Number.isInteger(value)) {
        return value.toLocaleString('en-US');
    }

    // Round to 10 decimal places to avoid floating-point display noise
    const rounded = parseFloat(value.toFixed(10));
    return rounded.toLocaleString('en-US', { maximumFractionDigits: 10 });
}

/**
 * Check if a character is an arithmetic operator
 * @param {string} char
 * @returns {boolean}
 */
export function isOperator(char) {
    return ['+', '-', '*', '/'].includes(char);
}

/**
 * Check if a character is a digit
 * @param {string} char
 * @returns {boolean}
 */
export function isDigit(char) {
    return char >= '0' && char <= '9';
}

/**
 * Check if a string represents an error message
 * @param {*} value
 * @returns {boolean}
 */
export function isError(value) {
    return typeof value === 'string' && value.startsWith('Error:');
}
