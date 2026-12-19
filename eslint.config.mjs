import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: [".next/**", "out/**", "node_modules/**"],
  },
  {
    rules: {
      // Static export with images: { unoptimized: true } intentionally uses standard <img> tags
      "@next/next/no-img-element": "off",
    },
  },
];

export default eslintConfig;
