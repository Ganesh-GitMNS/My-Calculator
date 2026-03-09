/**
 * Calculator Logic Module
 * Performs arithmetic operations and expression evaluation.
 */

import { tokenize, validate } from './parser.js';

/**
 * Add two numbers
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
export function add(a, b) {
    return a + b;
}

/**
 * Subtract two numbers
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
export function subtract(a, b) {
    return a - b;
}

/**
 * Multiply two numbers
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
export function multiply(a, b) {
    return a * b;
}

/**
 * Divide two numbers with zero-check
 * @param {number} a
 * @param {number} b
 * @returns {number|string}
 */
export function divide(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero";
    }
    return a / b;
}

/**
 * Evaluate a mathematical expression string.
 * Respects operator precedence (* / before + -).
 * @param {string} expression
 * @returns {number|string} result or error message
 */
export function evaluate(expression) {
    if (!expression || expression.trim() === '') {
        return "Error: Empty expression";
    }

    const tokens = tokenize(expression);
    const validation = validate(tokens);

    if (validation !== true) {
        return validation; // returns error string
    }

    try {
        const result = computeWithPrecedence(tokens);

        if (typeof result === 'string') {
            return result; // error from divide
        }

        if (!isFinite(result)) {
            return "Error: Invalid result";
        }

        return result;
    } catch (e) {
        return "Error: Invalid expression";
    }
}

/**
 * Compute token list respecting operator precedence.
 * Pass 1: handle * and /
 * Pass 2: handle + and -
 * @param {Array} tokens
 * @returns {number|string}
 */
function computeWithPrecedence(tokens) {
    // Convert token values: numbers become floats, operators stay as strings
    let values = tokens.map(t => t.type === 'number' ? parseFloat(t.value) : t.value);

    // Pass 1: Multiply and Divide (left to right)
    let i = 1;
    while (i < values.length) {
        if (values[i] === '*' || values[i] === '/') {
            const left = values[i - 1];
            const right = values[i + 1];
            let result;

            if (values[i] === '*') {
                result = multiply(left, right);
            } else {
                result = divide(left, right);
                if (typeof result === 'string') return result;
            }

            values.splice(i - 1, 3, result);
        } else {
            i += 2;
        }
    }

    // Pass 2: Add and Subtract (left to right)
    i = 1;
    while (i < values.length) {
        if (values[i] === '+' || values[i] === '-') {
            const left = values[i - 1];
            const right = values[i + 1];
            let result;

            if (values[i] === '+') {
                result = add(left, right);
            } else {
                result = subtract(left, right);
            }

            values.splice(i - 1, 3, result);
        } else {
            i += 2;
        }
    }

    return values[0];
}
