---
mode: agent
---
Create a step-by-step test automation task to:
1. **Receive a scenario described in manual navigation steps**
2. **Automate the scenario in the browser using Playwright MCP**
3. **Generate a Playwright test file in the framework using TypeScript**
4. **Ensure the test runs only in the Chrome browser**
5. **Open the test results in the browser**

### Requirements:
- Accept manual navigation steps as input (e.g., "Go to login page, enter username, click login")
- Use Playwright MCP to perform the same actions in the browser
- Generate a test spec in the `tests/` folder using the Page Object Model (POM) structure
- Use TypeScript for the test file
- Target only the Chrome browser in the generated test (`chromium` project)
- Ensure that only the newly created test file is executed (e.g., by running Playwright with the specific test file path)

- For every assertion in the generated test, insert a screenshot capture step immediately before the assertion.
- Use Playwright's `page.screenshot({ path: 'screenshots/<step-name>.png' })` to save screenshots, naming them according to the test step or assertion for clarity.
- Ensure the screenshots are stored in a dedicated `screenshots/` folder within the project for easy access and review.
- Add comments in the code to indicate where screenshots are taken and why, to help future developers understand the purpose.
- After test execution, open the results (report) in the browser

### Constraints:
- Use Playwright Test Runner
- Use `test.describe`, `test.beforeEach`, and `test.step` for structure
- Assertions must be specific and relevant to the scenario
- The generated test should be added to the framework and runnable via the test command

### Output:
- Automate the scenario in the browser
- Generate and save the corresponding `.ts` test file in the `tests/` folder
- Run the test in Chrome and open the results in the browser
- Provide comments in the code to guide future developers

### Error Handling:
- If any errors occur during test execution, analyze the error, automatically correct the test code, and rerun the test until it passes without errors.
- Report the corrections made and ensure the final output is error-free.

### Additional Instructions for Manual QA Scenarios:

- Accept manual test steps as input (e.g., "Navigate to login page, enter username, click login").
- For each manual step, automate the corresponding action in the browser using Playwright MCP.
- Ensure that for every manual step, a browser snapshot is taken and saved in a dedicated `screenshots/` folder within the project.
  - Use Playwright's `page.screenshot({ path: 'screenshots/<step-name>.png' })` to save screenshots.
  - Name the screenshots according to the test step or assertion for clarity.
  - Add comments in the code to indicate where screenshots are taken and why, to help future developers understand the purpose.
- Document observations and improvements for each step in a separate notes file.
  - Observations: Any unexpected behavior, UI issues, or performance delays.
  - Improvements: Suggestions for enhancing the user experience or fixing bugs.
- Handle browser or JavaScript pop-ups (e.g., "Change your password") by closing them and taking a snapshot before closing.
- Ensure the generated test file adheres to the Page Object Model (POM) structure and is runnable via the test command.