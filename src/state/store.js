/**
 * State Store Module
 * Centralized state management with observer pattern.
 */

/**
 * Create a new calculator store.
 * @returns {object} store with state and methods
 */
export function createStore() {
    let state = {
        currentExpression: '',
        result: '',
        history: [],
        memory: 0
    };

    const listeners = [];

    /**
     * Notify all subscribers of state change.
     */
    function notify() {
        listeners.forEach(fn => fn({ ...state }));
    }

    return {
        /**
         * Get current state (copy).
         * @returns {object}
         */
        getState() {
            return { ...state };
        },

        /**
         * Subscribe to state changes.
         * @param {Function} listener
         * @returns {Function} unsubscribe function
         */
        subscribe(listener) {
            listeners.push(listener);
            // Immediately call with current state
            listener({ ...state });
            return () => {
                const idx = listeners.indexOf(listener);
                if (idx > -1) listeners.splice(idx, 1);
            };
        },

        /**
         * Append a character to the current expression.
         * @param {string} char
         */
        appendToExpression(char) {
            state.currentExpression += char;
            state.result = '';
            notify();
        },

        /**
         * Set the result value.
         * @param {string|number} value
         */
        setResult(value) {
            state.result = value;
            notify();
        },

        /**
         * Clear expression and result.
         */
        clearExpression() {
            state.currentExpression = '';
            state.result = '';
            notify();
        },

        /**
         * Delete the last character from the expression.
         */
        deleteLastChar() {
            state.currentExpression = state.currentExpression.slice(0, -1);
            notify();
        },

        /**
         * Set the current expression directly.
         * @param {string} expr
         */
        setExpression(expr) {
            state.currentExpression = expr;
            notify();
        },

        /**
         * Save a calculation to history.
         * @param {string} expression
         * @param {string|number} result
         */
        saveToHistory(expression, result) {
            state.history.unshift({ expression, result, timestamp: Date.now() });
            // Keep last 20 entries
            if (state.history.length > 20) {
                state.history = state.history.slice(0, 20);
            }
            notify();
        },

        /**
         * Clear all history.
         */
        clearHistory() {
            state.history = [];
            notify();
        },

        /**
         * Add current result to memory.
         * @param {number} value
         */
        memoryAdd(value) {
            if (typeof value === 'number' && isFinite(value)) {
                state.memory += value;
                notify();
            }
        },

        /**
         * Subtract current result from memory.
         * @param {number} value
         */
        memorySub(value) {
            if (typeof value === 'number' && isFinite(value)) {
                state.memory -= value;
                notify();
            }
        },

        /**
         * Recall memory value.
         * @returns {number}
         */
        memoryRecall() {
            return state.memory;
        },

        /**
         * Clear memory.
         */
        memoryClear() {
            state.memory = 0;
            notify();
        }
    };
}
