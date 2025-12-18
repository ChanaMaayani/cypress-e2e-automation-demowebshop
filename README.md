# Cypress E2E Automation – Demo Web Shop

End-to-end automation project using **Cypress** for an e-commerce website.
Covers cart flow, registration form validation, and dynamic content behavior.

## ✅ What’s Covered
### 1) Cart Flow (3 categories)
- Adds products from **Books**, **Jewelry**, **Apparel & Shoes**
- One product is added with **quantity = 2**
- Validates cart calculation by comparing:
  - sum of all line subtotals
  - vs cart total displayed on the page
- Takes a final screenshot

### 2) Registration Form (6+ fields)
- Fills a registration form with required fields
- Validates successful registration / expected messages

### 3) Dynamic Content Test
- Performs an action that changes page content (e.g., quantity change)
- Waits for the change
- Saves screenshot **before** and **after**

## 🧰 Tech Stack
- Cypress (E2E)
- JavaScript
- Node.js

## ▶️ How to Run
```bash
npm install
npx cypress open


Headless run:
npx cypress run

📁 Project Structure
cypress/e2e/ – test specs
cypress.config.js – Cypress config


