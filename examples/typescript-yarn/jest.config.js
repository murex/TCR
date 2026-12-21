module.exports = {
  reporters: ["default", "jest-junit"],
  testEnvironment: "node",
  testEnvironmentOptions: {
    customExportConditions: ["node", "node-addons"],
  },
};
