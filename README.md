# DLD Toolkit

A responsive Digital Logic Design toolkit with a polished Apple-style UI.

## Categories

### Number Systems
- Decimal → Binary
- Binary → Decimal
- Decimal → Octal
- Octal → Decimal
- Decimal → Hexadecimal
- Hexadecimal → Decimal
- Binary ↔ Hex
- Hex → Binary
- 1's Complement
- 2's Complement
- Binary Addition
- Binary Subtraction
- Gray Code
- BCD
- Excess-3

### Digital Logic
- Boolean Simplifier
- K-Map Solver (2, 3, 4, 5 variables)
- Truth Table Generator
- SOP / POS Converter
- Logic Gate Simulator

## K-Map Solver

The K-Map solver:
- validates minterms, maxterms and don't-care conditions
- supports 2–5 variables
- displays simplified SOP
- displays simplified POS
- shows a Gray-code K-Map
- visually marks selected grouping cells
- shows group details and implicants

## Theme

The theme button cycles through:
1. System
2. Dark — blue + black
3. Light — olive green + white

The selected theme is stored in localStorage.

## Run

No build step is required.

Open `index.html` in a modern browser.

The project uses Lucide icons from a CDN. Internet access is needed for the icon library unless you replace the CDN assets with a local copy.

## Files

- `index.html` — structure
- `style.css` — UI, responsive design, themes and animations
- `app.js` — tools, validation, calculations and K-Map minimization
