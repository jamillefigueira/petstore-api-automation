# PetStore API - Sales Workflow Testing with Playwright

## About the Project

This project contains automated API tests for the Swagger Petstore API, developed using **JavaScript** and **Playwright**.

The goal is to validate a complete sales workflow, from registering a pet and a user to creating and retrieving an order.

## Technologies

- JavaScript
- Node.js
- Playwright
- REST API
- JSON

## Test Scenarios

The project contains six sequential test scenarios:

1. **Create Crookshanks** – Register a new pet.
2. **Register Hermione Granger** – Create a new user.
3. **Create an order for Crookshanks** – Submit a new store order.
4. **Check Crookshanks status after sale** – Retrieve the pet information.
5. **Check Crookshanks order** – Retrieve and validate the order details.
6. **Check Hermione Granger** – Retrieve and validate the user information.

The tests use Playwright's API request capabilities and are organized in a serial test suite.

## Project Structure

```text
PetstoreTests/
├── data/
│   └── json/
│       ├── pet.json
│       ├── user.json
│       └── order.json
├── tests/
│   └── petstore-flow.spec.js
├── playwright.config.js
├── package.json
└── README.md
```

## How to Run

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Install dependencies:

```bash
npm install
```

Run the API test flow using Chromium:

```bash
npx playwright test tests/petstore-flow.spec.js --project=chromium
```

View the HTML report:

```bash
npx playwright show-report
```

## Test Results

All six test scenarios passed successfully during the execution of this project.

## API

The tests use the [Swagger Petstore API](https://petstore.swagger.io/).

---

**Project developed as part of my QA Automation learning journey.**