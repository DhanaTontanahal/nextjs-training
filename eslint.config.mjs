import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // Next.js + TS presets
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  // 🔧 Your project-wide rules (flat config objects)
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
    rules: {
      // keep react hooks rules from Next preset; add a couple of quality-of-life rules:
      "unused-imports/no-unused-imports": "warn",
      "unused-imports/no-unused-vars": [
        "warn",
        { args: "after-used", argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "simple-import-sort/imports": "warn",
      "simple-import-sort/exports": "warn",
    },
    plugins: {
      "unused-imports": require("eslint-plugin-unused-imports"),
      "simple-import-sort": require("eslint-plugin-simple-import-sort"),
    },
  },

  // ⤵️ Put Prettier LAST so it disables conflicting stylistic rules
  ...compat.extends("prettier"),
];

export default eslintConfig;
