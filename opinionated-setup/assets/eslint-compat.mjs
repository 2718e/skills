import compat from "eslint-plugin-compat";

// Adapt files to the project's browser-side sources before merging.
export default {
  ...compat.configs["flat/recommended"],
  files: ["src/**/*.{js,jsx,ts,tsx}"],
};
