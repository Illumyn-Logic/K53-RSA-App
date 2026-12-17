module.exports = {
  preset: 'jest-expo',
  testMatch: ['**/__tests__/**/*.test.[jt]s?(x)'],
  setupFilesAfterEnv: ['<rootDir>/__tests__/setup.ts'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' },
  collectCoverageFrom: [
    'utils/{dates,testEngine,persistedState,progress,storage,learningPath,dailyActivity,practiceRewards,quickPlayPath,learningContent,practiceReview,quickPlayPerformance,assessmentCore,examEngine,examPersistence}.ts',
    'store/**/*.ts',
  ],
  coverageDirectory: 'coverage',
  coverageThreshold: {
    global: { statements: 85, branches: 80, functions: 80, lines: 85 },
  },
  clearMocks: true,
};
