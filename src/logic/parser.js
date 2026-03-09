/**
 * Expression Parser Module
 * Tokenizes and validates mathematical expressions.
 */

const OPERATORS = ['+', '-', '*', '/'];

/**
 * Tokenize an expression string into number and operator tokens.
 * Handles multi-digit numbers and decimals.
 * @param {string} expression
 * @returns {Array<{type: string, value: string}>}
 */
export function tokenize(expression) {
    const tokens = [];
    let current = '';

    for (let i = 0; i < expression.length; i++) {
        const char = expression[i];

        if (char === ' ') continue;

        if (OPERATORS.includes(char)) {
            // Handle negative numbers at start or after operator (only when no digits accumulated)
            if (char === '-' && current === '' && (tokens.length === 0 || tokens[tokens.length - 1].type === 'operator')) {
                current += char;
                continue;
            }

            if (current !== '') {
                tokens.push({ type: 'number', value: current });
                current = '';
            }
            tokens.push({ type: 'operator', value: char });
        } else if (isDigitOrDot(char)) {
            current += char;
        }
    }

    if (current !== '') {
        tokens.push({ type: 'number', value: current });
    }

    return tokens;
}

/**
 * Validate a token array for correctness.
 * @param {Array} tokens
 * @returns {true|string} true if valid, error message otherwise
 */
export function validate(tokens) {
    if (!tokens || tokens.length === 0) {
        return "Error: Empty expression";
    }

    // Must start with a number
    if (tokens[0].type !== 'number') {
        return "Error: Expression must start with a number";
    }

    // Must end with a number
    if (tokens[tokens.length - 1].type !== 'number') {
        return "Error: Expression must end with a number";
    }

    // Check for consecutive operators
    for (let i = 0; i < tokens.length - 1; i++) {
        if (tokens[i].type === 'operator' && tokens[i + 1].type === 'operator') {
            return "Error: Consecutive operators are not allowed";
        }
    }

    // Validate all number tokens are actual numbers
    for (const token of tokens) {
        if (token.type === 'number' && isNaN(parseFloat(token.value))) {
            return "Error: Invalid number";
        }
    }

    return true;
}

/**
 * Check if a character is a digit or decimal point
 * @param {string} char
 * @returns {boolean}
 */
function isDigitOrDot(char) {
    return (char >= '0' && char <= '9') || char === '.';
}
