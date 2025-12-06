module.exports = {
  customSyntax: "postcss-scss",
  plugins: [
    "@stylistic/stylelint-plugin",
    "stylelint-scss"
  ],
  extends: [
    "stylelint-config-standard-scss",
    "stylelint-config-recommended-scss",
    "stylelint-config-prettier-scss"
  ],
  rules: {
    "@stylistic/string-quotes": "double",
    "@stylistic/indentation": 2,

    "max-nesting-depth": 4,
    "selector-class-pattern": "^[a-z0-9\\-_]+$",

    "scss/at-rule-no-unknown": true,
    "scss/no-global-function-names": null,
    "scss/dollar-variable-pattern": "^[a-z0-9\\-]+$",

    "color-function-notation": null,
    "alpha-value-notation": null,
    "color-hex-length": null,
    "media-feature-range-notation": null,
    "no-descending-specificity": null,

    "declaration-empty-line-before": null,
    "rule-empty-line-before": null,
    "comment-empty-line-before": null,
    "shorthand-property-no-redundant-values": null,
    "no-empty-source": null
  }
};
