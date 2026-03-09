/**
 * Display Component
 * Shows the current expression and result.
 */

/**
 * Create the calculator display element.
 * Subscribes to store for live updates.
 * @param {object} store - The calculator state store
 * @returns {HTMLElement}
 */
export function createDisplay(store) {
    const display = document.createElement('div');
    display.className = 'calc-display';
    display.id = 'calculator-display';

    const expressionEl = document.createElement('div');
    expressionEl.className = 'calc-display__expression';
    expressionEl.id = 'display-expression';

    const resultEl = document.createElement('div');
    resultEl.className = 'calc-display__result';
    resultEl.id = 'display-result';

    display.appendChild(expressionEl);
    display.appendChild(resultEl);

    // Subscribe to store changes
    store.subscribe((state) => {
        expressionEl.textContent = state.currentExpression || '0';
        if (state.result !== '' && state.result !== undefined) {
            resultEl.textContent = typeof state.result === 'number'
                ? formatDisplayNumber(state.result)
                : state.result;
            resultEl.classList.toggle('calc-display__result--error',
                typeof state.result === 'string' && state.result.startsWith('Error'));
        } else {
            resultEl.textContent = '';
            resultEl.classList.remove('calc-display__result--error');
        }
    });

    return display;
}

/**
 * Format a number for display
 * @param {number} num
 * @returns {string}
 */
function formatDisplayNumber(num) {
    if (Number.isInteger(num) && Math.abs(num) < 1e15) {
        return num.toLocaleString('en-US');
    }
    const str = parseFloat(num.toFixed(10)).toString();
    return str;
}
