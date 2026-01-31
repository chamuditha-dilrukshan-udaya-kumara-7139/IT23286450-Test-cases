Project ID - IT23286450

Test frame work - Playwright

Languages - Javascript(node.js)

Playwright Automation Testing  - Assignment 01

This repository contains an end-to-end test automation project developed using Playwright.
It includes all test scripts, configuration files, and documentation required to install dependencies, run test cases, and view test reports.
This is used to test the swifttranslator tool.

📌 Repository Access

This repository is publicly accessible.

🛠 Prerequisites

Make sure the following are installed on your system:

Node.js (version 16 or above recommended)
Check version:

node -v

🧑‍💻 Setup and Installation
Install Project Dependencies

First, clone this repository and navigate to the project folder:

git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name


Then, install the necessary dependencies:

npm install

Install Playwright Browsers

Install Playwright and the required browsers:

npx playwright install

🚀 Running Test Cases

To execute the tests, run the following command:

npx playwright test

Run tests with browser UI (headed mode)

To run tests in headed mode (with browser UI visible):

npx playwright test --headed

Run a specific test file

You can run a specific test file by providing its path:

npx playwright test tests/example.spec.js

Run tests in a specific browser

To run tests in a specific browser (e.g., Chromium):

npx playwright test --project=chromium

📊 HTML Test Report

Generate an HTML test report for better visualization of test results:

npx playwright show-report

📚 Test Framework Details

Test Framework: Playwright

Language: JavaScript (Node.js)

Project ID: IT23286450

📝 Contribution

If you want to contribute to the project:

Fork the repository to your GitHub account.

Clone your fork to your local machine.

Create a new branch for your changes:

git checkout -b my-feature-branch


Make changes and commit them:

git commit -am 'Added new feature'


Push changes to your fork:

git push origin my-feature-branch


Create a Pull Request to the original repository.








