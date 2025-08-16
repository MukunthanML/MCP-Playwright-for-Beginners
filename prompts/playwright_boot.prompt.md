---
mode: agent
---
Create a step-by-step test automation task to:
1. **Initialize a new Playwright project**
2. **Verify Playwright installation**
3. **Customize the folder structure** to align with enterprise standards

### Requirements:
- Use TypeScript as the language
- Structure the project based on Page Object Model (POM)
- Include a reusable `utils/` folder for helpers
- Include a `data/` folder for test data
- Include a `config/` folder for environment and base URL configs
- Include a `tests/` folder to organize test specs
- Include a `pages/` folder to store Page Object classes

### Folder structure to follow:
project-root/
├── config/
│ └── env.ts
├── data/
│ └── loginData.json
├── pages/
│ └── LoginPage.ts
├── tests/
│ └── login.spec.ts
├── utils/
│ └── customLogger.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json

### Tasks:
- Step 1: Install Playwright with TypeScript and generate the base config
- Step 2: Create the above folder structure
- Step 3: Write a reusable Page Object Model class for the login page (`LoginPage.ts`)
- Step 4: Implement a basic utility logger (`customLogger.ts`)
- Step 5: Write a test that uses the POM structure to perform a login using data from `loginData.json`
- Step 6: Run Playwright's type and config checks (e.g., `npx playwright test --list` or `npx tsc --noEmit`) to verify setup without executing tests
- Step 7: Include test command in `package.json` scripts

### Constraints:
- Use Playwright Test Runner
- Prefer `getByTestId` selectors
- Use `test.describe`, `test.beforeEach`, and `test.step` for structure
- Assertions must be specific
- Ensure the test passes without errors

### Output:
Generate all relevant `.ts` and `.json` files as per the above structure. Provide comments inside the code where appropriate to guide future developers.