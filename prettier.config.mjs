/** @type {import("prettier").Config} */
export default {
  semi: true,
  tabWidth: 2,
  useTabs: false,
  printWidth: 100,
  organizeImportsSkipDestructiveCodeActions: true,
  plugins: [
    "prettier-plugin-astro",
    "prettier-plugin-svelte",
    "prettier-plugin-organize-imports",
    "prettier-plugin-tailwindcss", // Must come last
  ],
  tailwindStylesheet: "./src/styles/main.css",
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],
};
