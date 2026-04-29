import js from "@eslint/js";
import wordpress from "@wordpress/eslint-plugin";

export default [
  {
    ignores: ["build/**", "node_modules/**"],
  },

  js.configs.recommended,

  {
    plugins: {
      "@wordpress": wordpress,
    },

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    rules: {
      ...wordpress.configs.recommended.rules,
      "no-unused-vars": "warn",
    },
  },
];