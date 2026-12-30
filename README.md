# Ecommerce QA Project

End-to-end **UI, API, Schema, and Database QA Automation Suite** for an Express + SQLite e-commerce order system, built with **Playwright**, **TypeScript**, **Ajv**, and **GitHub Actions**.

## Tech Stack
- **Backend & Database:** Node.js, Express 5, SQLite (`better-sqlite3`)
- **Automation & Validation:** Playwright, TypeScript, Ajv (JSON Schema)
- **CI/CD:** GitHub Actions (automated type-checking, browser tests, HTML report artifacts)

## Project Structure
```text
├── .github/workflows/playwright.yml  # CI pipeline (Node 24, typecheck, Playwright)
├── docs/
│   ├── bug-reports.md                # Structured bug reports (BUG-001, BUG-002)
│   └── test-cases.md                 # Manual positive, negative & edge test cases
├── fixtures/test.js                  # Custom Playwright fixture for OrderPage
├── pages/OrderPage.js                # Page Object Model for checkout UI
├── public/                           # Frontend HTML/CSS (Laptop order page)
├── schemas/                          # Ajv JSON schemas for API responses
├── sql/verification.sql              # SQLite verification queries
├── tests/                            # Playwright UI & API test specs (.js / .ts)
├── database.js                       # SQLite schema & seed data (products, orders)
├── server.js                         # Express API (GET /products, POST /orders)
├── playwright.config.js              # Playwright config (workers: 1, webServer)
└── tsconfig.json                     # TypeScript config
```

## API Endpoints
- `GET /products` — Returns all seeded products (`id`, `name`, `price`, `stock`).
- `POST /orders` — Validates email, product existence, positive integer quantity, and available stock; decrements stock and inserts the order inside a single atomic SQLite transaction.

## Test Coverage (23 Playwright Tests)
- **API & Database (`tests/api.test.js`):** Product listing, schema validation, positive/boundary order creation, overselling prevention (consecutive orders), non-existent product, zero/negative/fractional quantities, and data-driven invalid email cases.
- **UI Automation (`tests/order-ui.test.js`):** Valid order placement and out-of-stock rejection using Page Object Model and custom fixtures. *(Note: The current UI focuses on `Laptop` / `product_id: 1`, while API tests cover all three seeded products.)*
- **TypeScript Specs (`tests/products-api.spec.ts`, `tests/wireless-mouse-order.spec.ts`, `tests/typescript-demo.spec.ts`):** Typed API response checks, schema validation, and database stock verification.

## How to Run Locally
```bash
npm install
npx playwright install --with-deps
npm run typecheck
npm test
```
To start the app manually: `node server.js` (runs on `http://127.0.0.1:3000`).