// jest.config.js
// eslint-disable-next-line @typescript-eslint/no-require-imports -- Required for Jest setup
const nextJest = require("next/jest");

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: "./",
});

// Add any custom config to be passed to Jest
/** @type {import('jest').Config} */
const customJestConfig = {
  // The default "babel" provider loads test-exclude 6, which cannot load the overridden glob 14.
  coverageProvider: "v8",
  // Add more setup options before each test is run
  // setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  // if using TypeScript with a baseUrl set to the root directory then you need the below for alias' to work
  moduleDirectories: ["node_modules", "<rootDir>/"],
  moduleNameMapper: {
    "\\.mdx$": "<rootDir>/__mocks__/mdx.ts",
    // findable-ui's MarkdownRenderer imports the ESM-only remark/rehype/unified
    // chain, which next/jest leaves untransformed; stub it (no test renders markdown).
    "^@databiosphere/findable-ui/lib/components/MarkdownRenderer/markdownRenderer$":
      "<rootDir>/__mocks__/markdownRenderer.tsx",
  },
  testEnvironment: "jest-environment-jsdom",
  testPathIgnorePatterns: [
    "/node_modules/",
    "/e2e/",
    "/analytics/",
    // Shared helpers for the view model builder tests, not test suites.
    "/__tests__/viewModelBuilders/utils/",
  ],
};

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig);
