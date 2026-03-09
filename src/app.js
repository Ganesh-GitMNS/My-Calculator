/**
 * Calculator App – Entry Point
 * Connects UI components, logic, and state.
 */

import { createStore } from './state/store.js';
import { createDisplay } from './components/Display.js';
import { createKeypad } from './components/Keypad.js';
import { evaluate } from './logic/calculator.js';
import { isOperator } from './utils/helpers.js';

/**
 * Initialize the Calculator Application.
 */
function init() {
    const store = createStore();
    const app = document.getElementById('app');

    // ---- Build UI ----
    const container = document.createElement('div');
    container.className = 'app-container';

    // Header with theme toggle and history button
    const header = createHeader(store);
    container.appendChild(header);

    // Calculator shell
    const calculator = document.createElement('div');
    calculator.className = 'calculator';
    calculator.id = 'calculator';

    // Display
    const display = createDisplay(store);
    calculator.appendChild(display);

    // Keypad with handlers
    const handlers = createHandlers(store);
    const keypad = createKeypad(handlers);
    calculator.appendChild(keypad);

    // History panel (inside calculator for overlay)
    const historyPanel = createHistoryPanel(store);
    calculator.appendChild(historyPanel);

    container.appendChild(calculator);

    // Keyboard hint
    const hint = document.createElement('div');
    hint.className = 'keyboard-indicator';
    hint.textContent = '⌨ Keyboard supported';
    container.appendChild(hint);

    app.appendChild(container);

    // ---- Keyboard Support ----
    setupKeyboard(store, handlers);
}

/**
 * Create the header bar with title, theme toggle, and history button.
 */
function createHeader(store) {
    const header = document.createElement('div');
    header.className = 'calc-header';

    const title = document.createElement('span');
    title.className = 'calc-header__title';
    title.textContent = 'Calculator';

    const actions = document.createElement('div');
    actions.className = 'calc-header__actions';

    // History toggle
    const historyBtn = document.createElement('button');
    historyBtn.className = 'header-btn';
    historyBtn.id = 'btn-history';
    historyBtn.innerHTML = '🕘';
    historyBtn.title = 'History';
    historyBtn.addEventListener('click', () => {
        const panel = document.querySelector('.history-panel');
        panel.classList.toggle('open');
        historyBtn.classList.toggle('active');
    });

    // Theme toggle
    const themeBtn = document.createElement('button');
    themeBtn.className = 'header-btn';
    themeBtn.id = 'btn-theme';
    themeBtn.innerHTML = '☀️';
    themeBtn.title = 'Toggle theme';
    themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        themeBtn.innerHTML = next === 'light' ? '🌙' : '☀️';
    });

    actions.appendChild(historyBtn);
    actions.appendChild(themeBtn);

    header.appendChild(title);
    header.appendChild(actions);

    return header;
}

/**
 * Create handler functions wired to the store and logic.
 */
function createHandlers(store) {
    let justEvaluated = false;

    return {
        onDigit(digit) {
            if (justEvaluated) {
                store.clearExpression();
                justEvaluated = false;
            }
            store.appendToExpression(digit);
        },

        onOperator(op) {
            const state = store.getState();
            const expr = state.currentExpression;

            // If just evaluated, continue with result
            if (justEvaluated && state.result !== '' && typeof state.result === 'number') {
                store.setExpression(String(state.result));
                justEvaluated = false;
            }

            // Don't allow operator at start (except minus for negatives)
            if (expr === '' && op !== '-') return;

            // Replace trailing operator
            if (expr.length > 0 && isOperator(expr[expr.length - 1])) {
                store.setExpression(expr.slice(0, -1) + op);
                return;
            }

            store.appendToExpression(op);
        },

        onEquals() {
            const state = store.getState();
            if (!state.currentExpression) return;

            const result = evaluate(state.currentExpression);
            store.setResult(result);

            if (typeof result === 'number') {
                store.saveToHistory(state.currentExpression, result);
            }

            justEvaluated = true;
        },

        onClear() {
            store.clearExpression();
            justEvaluated = false;
        },

        onDelete() {
            if (justEvaluated) {
                store.clearExpression();
                justEvaluated = false;
                return;
            }
            store.deleteLastChar();
        },

        onDot() {
            const state = store.getState();
            const expr = state.currentExpression;

            if (justEvaluated) {
                store.clearExpression();
                store.appendToExpression('0.');
                justEvaluated = false;
                return;
            }

            // Find the last number segment
            const parts = expr.split(/[\+\-\*\/]/);
            const lastPart = parts[parts.length - 1];

            // Don't add dot if current number already has one
            if (lastPart && lastPart.includes('.')) return;

            // If empty or ends with operator, prepend 0
            if (expr === '' || isOperator(expr[expr.length - 1])) {
                store.appendToExpression('0.');
            } else {
                store.appendToExpression('.');
            }
        },

        onNegate() {
            const state = store.getState();
            const expr = state.currentExpression;

            if (justEvaluated && typeof state.result === 'number') {
                store.setExpression(String(-state.result));
                store.setResult(-state.result);
                return;
            }

            // Simple negation: wrap with negative
            if (expr && !isNaN(parseFloat(expr)) && !expr.includes('+') && !expr.includes('-') && !expr.includes('*') && !expr.includes('/')) {
                const num = parseFloat(expr);
                store.setExpression(String(-num));
            }
        },

        onPercent() {
            const state = store.getState();
            const expr = state.currentExpression;

            if (expr && !isNaN(parseFloat(expr))) {
                const parts = expr.split(/[\+\-\*\/]/);
                const lastPart = parts[parts.length - 1];
                if (lastPart) {
                    const percentValue = parseFloat(lastPart) / 100;
                    const newExpr = expr.slice(0, expr.length - lastPart.length) + String(percentValue);
                    store.setExpression(newExpr);
                }
            }
        },

        onMemory(action) {
            const state = store.getState();
            let value = state.result;
            if (value === '' || value === undefined) {
                value = parseFloat(state.currentExpression);
            }

            switch (action) {
                case 'add':
                    if (typeof value === 'number' && isFinite(value)) {
                        store.memoryAdd(value);
                    }
                    break;
                case 'sub':
                    if (typeof value === 'number' && isFinite(value)) {
                        store.memorySub(value);
                    }
                    break;
                case 'recall': {
                    const memVal = store.memoryRecall();
                    if (justEvaluated) {
                        store.clearExpression();
                        justEvaluated = false;
                    }
                    store.appendToExpression(String(memVal));
                    break;
                }
                case 'clear':
                    store.memoryClear();
                    break;
            }
        }
    };
}

/**
 * Create the history overlay panel.
 */
function createHistoryPanel(store) {
    const panel = document.createElement('div');
    panel.className = 'history-panel';
    panel.id = 'history-panel';

    const header = document.createElement('div');
    header.className = 'history-panel__header';

    const titleRow = document.createElement('div');
    titleRow.style.display = 'flex';
    titleRow.style.alignItems = 'center';
    titleRow.style.gap = '12px';

    const title = document.createElement('span');
    title.className = 'history-panel__title';
    title.textContent = 'History';

    const clearBtn = document.createElement('button');
    clearBtn.className = 'history-panel__clear';
    clearBtn.textContent = 'Clear All';
    clearBtn.addEventListener('click', () => {
        store.clearHistory();
    });

    titleRow.appendChild(title);
    titleRow.appendChild(clearBtn);

    const closeBtn = document.createElement('button');
    closeBtn.className = 'history-panel__close';
    closeBtn.innerHTML = '✕';
    closeBtn.addEventListener('click', () => {
        panel.classList.remove('open');
        document.getElementById('btn-history').classList.remove('active');
    });

    header.appendChild(titleRow);
    header.appendChild(closeBtn);
    panel.appendChild(header);

    const list = document.createElement('ul');
    list.className = 'history-panel__list';
    panel.appendChild(list);

    // Update list on state change
    store.subscribe((state) => {
        list.innerHTML = '';

        if (state.history.length === 0) {
            const empty = document.createElement('li');
            empty.className = 'history-panel__empty';
            empty.textContent = 'No calculations yet';
            list.appendChild(empty);
            return;
        }

        state.history.forEach((entry) => {
            const item = document.createElement('li');
            item.className = 'history-item';

            const expr = document.createElement('div');
            expr.className = 'history-item__expression';
            expr.textContent = entry.expression;

            const result = document.createElement('div');
            result.className = 'history-item__result';
            result.textContent = '= ' + (typeof entry.result === 'number'
                ? entry.result.toLocaleString('en-US')
                : entry.result);

            item.appendChild(expr);
            item.appendChild(result);

            // Click to reuse expression
            item.addEventListener('click', () => {
                store.setExpression(entry.expression);
                store.setResult(entry.result);
                panel.classList.remove('open');
                document.getElementById('btn-history').classList.remove('active');
            });

            list.appendChild(item);
        });
    });

    return panel;
}

/**
 * Set up keyboard event listeners.
 */
function setupKeyboard(store, handlers) {
    document.addEventListener('keydown', (e) => {
        const key = e.key;

        // Prevent default for calculator keys
        if (['Enter', 'Backspace', 'Escape', 'Delete'].includes(key) ||
            /^[0-9\+\-\*\/\.\%]$/.test(key)) {
            e.preventDefault();
        }

        // Digits
        if (/^[0-9]$/.test(key)) {
            handlers.onDigit(key);
            highlightButton(key);
            return;
        }

        // Operators
        if (['+', '-', '*', '/'].includes(key)) {
            handlers.onOperator(key);
            highlightButton(key);
            return;
        }

        // Decimal
        if (key === '.') {
            handlers.onDot();
            highlightButton('.');
            return;
        }

        // Equals / Enter
        if (key === 'Enter' || key === '=') {
            handlers.onEquals();
            highlightButton('=');
            return;
        }

        // Backspace
        if (key === 'Backspace') {
            handlers.onDelete();
            highlightButton('⌫');
            return;
        }

        // Escape / Delete = Clear
        if (key === 'Escape' || key === 'Delete') {
            handlers.onClear();
            highlightButton('C');
            return;
        }

        // Percent
        if (key === '%') {
            handlers.onPercent();
            highlightButton('%');
            return;
        }
    });
}

/**
 * Briefly highlight a button to show keyboard-triggered press.
 */
function highlightButton(value) {
    const btn = document.querySelector(`[data-value="${value}"]`);
    if (btn) {
        btn.classList.add('calc-btn--pressed');
        setTimeout(() => btn.classList.remove('calc-btn--pressed'), 150);
    }
}

// ---- Launch ----
document.addEventListener('DOMContentLoaded', init);
