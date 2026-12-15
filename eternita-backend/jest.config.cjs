/** @type {import('jest').Config} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/test"],
  moduleFileExtensions: ["ts", "js", "json"],
<<<<<<< HEAD
  moduleNameMapper: { "^@nestjs/swagger$": "<rootDir>/test/support/swagger-jest-shim.ts" },
=======
  moduleNameMapper: { "^@nestjs/swagger$": "<rootDir>/test/swagger-jest-shim.ts" },
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247
  testPathIgnorePatterns: ["/test/.*integration\\.test\\.ts$"],
};
