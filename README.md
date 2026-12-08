# Currency Converter

A web app that converts money between currencies using live exchange rates from a public API. The layout follows the provided Figma mockup (purple card, beige button, flags in dropdowns).

## Features
- Enter any amount and choose the **From** and **To** currencies (18 currencies, including USD, EUR, INR, KGS, RUB, KZT)
- Flags next to every currency (custom dropdown)
- **Swap** button to reverse the currencies
- Live rates from the API, loaded on page open, on **Get exchange rate**, on Enter, and when a currency changes
- Input validation and error message if the API is unavailable

## Tech stack
HTML, CSS, JavaScript (fetch / async-await). No frameworks, no build step.

## API
[ExchangeRate-API Open Access](https://www.exchangerate-api.com/docs/free) — `GET https://open.er-api.com/v6/latest/{BASE}`. No API key is needed.
Flags: [flagcdn.com](https://flagcdn.com). Font: Roboto (Google Fonts).

## Installation and launch
1. Clone the repository: `git clone https://github.com/<your-username>/currency-converter.git`
2. Open the folder: `cd currency-converter`
3. Open `index.html` in a browser (or use VS Code "Live Server"). An internet connection is required.

## Project structure
```
index.html   - page markup
style.css    - styles (Figma design)
script.js    - API request and logic
README.md    - documentation
```

## Deployment
GitHub Pages: Settings → Pages → Branch `main` / root → Save. The site will be available at `https://<your-username>.github.io/currency-converter/`.
