# Detailed Instructions for Test Generation and Execution

## Steps to Generate and Execute Tests

### 1. Create Page Object Files
- Create a separate file for each page in the application (e.g., `LoginPage.ts`, `InventoryPage.ts`, `CartPage.ts`, `CheckoutPage.ts`).
- Each file should encapsulate the actions and elements specific to that page.

### 2. Create Test Specification Files
- Place all test cases in the `tests` folder.
- Each test file should focus on a specific feature or workflow (e.g., `orderItem.spec.ts`).
- Include all necessary assertions to verify expected outcomes.

### 3. Update `tsconfig.json`
- Ensure the `tsconfig.json` file includes the following configuration:
```json
{
  "compilerOptions": {
    "target": "ES6",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["pages", "tests"]
}
```

### 4. Run Tests with HTML Reporter
- Use the following command to run tests and generate an HTML report:
```bash
npx playwright test --reporter=html
```

### 5. Open the HTML Report
- After running the tests, open the HTML report using the Playwright CLI:
```bash
npx playwright show-report
```
- The report will be served at a local URL (e.g., `http://localhost:9323`). Open this URL in your browser to view the report.

## Notes
- Ensure all page object files are placed in the `pages` folder.
- Place all test specification files in the `tests` folder.
- Use meaningful assertions in the test cases to verify expected outcomes.
- Normalize strings (e.g., trim whitespace) before asserting to avoid formatting issues.

## Example Workflow for a Test Case
1. Navigate to the required page.
2. Perform necessary actions (e.g., login, add items to the cart, fill forms).
3. Verify the expected outcomes using assertions.
4. Capture snapshots or logs for debugging if needed.

## Troubleshooting
- If the test fails due to selector issues, update the selectors in the corresponding page object file.
- If the HTML report is not generated, ensure the `--reporter=html` option is used when running tests.
- Use the Playwright snapshot feature to debug and verify the state of the page at each step.

## Guidelines for Upcoming Tests
- Follow the same structure for creating page object files and test specification files.
- Reuse existing page object methods wherever possible to avoid duplication.
- Keep test cases modular and focused on specific workflows or features.
- Regularly update the `tsconfig.json` file to include new folders or files if needed.
- Ensure all tests are run with the HTML reporter enabled for consistent reporting.
