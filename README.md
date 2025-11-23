# 🎭 Playwright Automation Project

<p align="center">
  <img src="https://playwright.dev/img/playwright-logo.svg" width="120" />
</p>

This repository contains **end-to-end (E2E) automated tests** built using **Playwright**, designed to ensure reliability, stability, and high-quality testing coverage for modern web applications.

## ⚡ Tech Stack

- 🎭 **Playwright** (Chromium, Firefox, WebKit)  
- 🟦 **TypeScript**  
- 🟩 **Node.js**  
- 📦 **NPM / Yarn**  
- 🖥️ **VS Code**

## 📥 Installation

Clone repository:

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

(Optional) Install browsers with additional dependencies:

```bash
npx playwright install --with-deps
```

## ▶️ Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test:

```bash
npx playwright test tests/example.spec.ts
```

Run using UI mode (recommended):

```bash
npx playwright test --ui
```

## 🧪 Project Structure

```
├── .github/workflows      # CI/CD pipelines
├── tests                  # Test specifications
├── playwright.config.ts   # Playwright configuration
├── package.json
└── README.md
```

## ⚙️ Configuration

Main configuration file:

```
playwright.config.ts
```

Key settings include:

- Browser selection  
- Timeouts  
- Retries  
- Parallel execution  
- Reporter format  
- Base URL  

Example snippet:

```ts
export default defineConfig({
  use: {
    headless: true,
    baseURL: 'https://example.com',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});
```

## 📊 Reports

Generate HTML report:

```bash
npx playwright show-report
```

Report output:

```
playwright-report/index.html
```

## 🚀 CI/CD Support (GitHub Actions)

Example workflow:

```yaml
name: Playwright Tests
on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: npm install
      - run: npx playwright install --with-deps
      - run: npx playwright test
```

## 🤝 Contributions

Pull requests are welcome.  
Please follow the coding guidelines and use clear commit messages.

## 📄 License

This project is licensed under the **MIT License**.
