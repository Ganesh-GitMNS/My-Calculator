# 📱 Basic Calculator App – Project Specification

## 1. Project Overview

The Basic Calculator App is a simple arithmetic application that performs:

- Addition (+)
- Subtraction (-)
- Multiplication (*)
- Division (/)

This document defines:
- App behavior
- Folder structure
- File organization
- Code storage strategy
- UI structure
- Optional enhancements
- Best practices for clean architecture

---

## 2. Application Features

### Core Features

- Input numbers using buttons
- Perform basic arithmetic operations
- Display current expression
- Show calculated result
- Clear (C) button
- Delete (⌫) button

### Optional Fancy Features

- Dark / Light mode toggle
- Keyboard support
- Calculation history
- Memory functions (M+, M-, MR)
- Responsive layout (mobile + desktop)
- Error handling for divide-by-zero

---

## 3. Recommended Folder Structure

A clean structure helps Antigravity understand logical separation.
calculator-app/
│
├── public/
│ └── index.html
│
├── src/
│ ├── assets/
│ │ ├── icons/
│ │ └── styles/
│ │ └── main.css
│ │
│ ├── components/
│ │ ├── Button.js
│ │ ├── Display.js
│ │ └── Keypad.js
│ │
│ ├── logic/
│ │ ├── calculator.js
│ │ └── parser.js
│ │
│ ├── utils/
│ │ └── helpers.js
│ │
│ ├── state/
│ │ └── store.js
│ │
│ └── app.js
│
├── tests/
│ └── calculator.test.js
│
├── package.json
├── README.md
└── calculator-app-spec.md

---

## 4. File Responsibilities

### 📄 index.html
- Root container
- Loads bundled JS
- Contains main app div

### 📄 app.js
- Entry point
- Connects UI + logic
- Initializes state

### 📄 components/

#### Button.js
- Reusable button component
- Handles click events
- Sends value to logic layer

#### Display.js
- Shows expression
- Shows result

#### Keypad.js
- Layout grid of buttons
- Imports Button component

---

## 5. Logic Layer

### 📄 calculator.js

Responsible for:
- Performing arithmetic operations
- Handling operator precedence
- Error handling

Example responsibility:
add(a, b)
subtract(a, b)
multiply(a, b)
divide(a, b)
evaluate(expression)

---

### 📄 parser.js

- Converts string expression into tokens
- Validates expression
- Prevents invalid input

---

## 6. State Management

### 📄 store.js

Manages:
- Current input
- Previous result
- History
- Memory values

Example state object:
{
currentExpression: "",
result: 0,
history: [],
memory: 0
}
---

## 7. Styling Structure

### 📁 styles/

#### main.css

Should contain:
- Layout grid
- Button styling
- Display styling
- Responsive breakpoints
- Theme variables

Example structure:
:root {
--primary-color: #4CAF50;
--background: #1e1e1e;
--text-color: #ffffff;
}
---

## 8. Code Organization Principles

### 1️⃣ Separation of Concerns
- UI code should not contain math logic.
- Logic should not manipulate DOM directly.

### 2️⃣ Reusable Components
- Buttons should be generic.
- Avoid hardcoding values inside components.

### 3️⃣ Single Responsibility
Each file should do ONE thing well.

### 4️⃣ Modular Design
Use ES Modules:

export function add() {}
import { add } from "./logic/calculator.js"


---

## 9. Error Handling Strategy

- Prevent multiple operators in a row
- Prevent empty evaluation
- Handle divide by zero
- Show user-friendly error messages

Example:

if (divisor === 0) {
return "Error: Cannot divide by zero";
}


---

## 10. Testing Strategy

Use a `tests/` folder.

Test:
- Addition logic
- Division by zero
- Complex expressions
- State updates

Example:

expect(add(2,3)).toBe(5);


---

## 11. Version Control Structure

Initialize Git:


git init


Use branches:

- main
- feature/ui
- feature/logic
- feature/history

Commit message style:


feat: added calculator logic
fix: handled divide by zero
style: improved button layout


---

## 12. Future Enhancements

- Scientific calculator mode
- Graph plotting
- Unit conversion
- Keyboard shortcuts
- PWA support
- LocalStorage history persistence

---

## 13. README.md Template

Your README should include:

- Project Description
- Installation
- Folder Structure
- Features
- Future Improvements
- Screenshots

---

## 14. Clean Architecture Summary

UI Layer → Components  
Logic Layer → Math Engine  
State Layer → Store  
Utility Layer → Helpers  

No layer should tightly depend on another.

---

## 15. Final Notes for Antigravity IDE

To help Antigravity analyze correctly:

- Keep folder names semantic
- Use consistent naming conventions
- Avoid deeply nested logic
- Document functions clearly
- Keep markdown structured with headings
- Use bullet lists instead of long paragraphs

---

# 🚀 End of Specification