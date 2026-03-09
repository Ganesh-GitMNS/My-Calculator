# 📱 Calculator App

A premium calculator web application built with vanilla JavaScript and ES Modules, featuring a clean architecture with separated UI, logic, and state layers.

## ✨ Features

- **Core Operations**: Addition, subtraction, multiplication, division
- **Operator Precedence**: `*` and `/` are evaluated before `+` and `-`
- **Dark / Light Mode**: Toggle between beautiful dark and light themes
- **Keyboard Support**: Full keyboard input for digits, operators, Enter, Backspace, Escape
- **Calculation History**: View and reuse past calculations
- **Memory Functions**: M+, M-, MR, MC
- **Error Handling**: Division by zero, invalid expressions, consecutive operators
- **Responsive Design**: Works on mobile and desktop

## 📂 Folder Structure

```
calculator-app/
├── public/
│   └── index.html
├── src/
│   ├── assets/styles/main.css
│   ├── components/
│   │   ├── Button.js
│   │   ├── Display.js
│   │   └── Keypad.js
│   ├── logic/
│   │   ├── calculator.js
│   │   └── parser.js
│   ├── state/
│   │   └── store.js
│   ├── utils/
│   │   └── helpers.js
│   └── app.js
└── README.md
```

## 🚀 Getting Started

1. Start a local server:
   ```bash
   npx -y http-server ./public -p 8080
   ```
2. Open `http://localhost:8080` in your browser.

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `0-9` | Input digits |
| `+ - * /` | Operators |
| `.` | Decimal point |
| `Enter` or `=` | Evaluate |
| `Backspace` | Delete last character |
| `Escape` or `Delete` | Clear all |
| `%` | Percent |

## 🔮 Future Improvements

- Scientific calculator mode
- Graph plotting
- Unit conversion
- PWA support
- LocalStorage history persistence
