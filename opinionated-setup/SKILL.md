---
name: opinionated-setup
description: Set up project verification with opinionated frontend browser compatibility checks. Use when this setup is requested, rather than for routine implementation.
---

# Opinionated setup

Set up one documented verification command for the selected Python or TypeScript project. Reuse existing tooling, configuration, package manager, workspace ownership, and lockfiles, including any prior setup. Install missing development tools and make reruns safe.

Include formatting checks, linting, static type checking, and test discovery and execution. Where choices are missing, use uv, Ruff, ty and pytest for Python; pnpm, Prettier, ESLint with typescript-eslint, TypeScript and Vitest for TypeScript. Enable strict type checking when introducing it; preserve existing type-check policy. If there are no tests, add one labelled infrastructure smoke test.

Run and document the command, working directory, prerequisites, and any smoke-only test status. Report existing failures rather than weakening checks or expanding into broad cleanup.

## Frontend compatibility

For frontend projects using ESLint:

- Use [the Browserslist template](assets/browserslist) as a starting point for shared browser targets. Its latest stable versions are informed by Baseline Newly available; they are an approximation, not a Baseline feature check. Preserve existing or explicitly requested support policies and report conflicts. Check the resolved targets.
- Install and configure `eslint-plugin-compat` for browser-side JavaScript and TypeScript, using those targets. Adapt [the ESLint flat config fragment](assets/eslint-compat.mjs) to the existing configuration and browser source paths; do not apply it to server code.
- Install and configure Stylelint and `stylelint-no-unsupported-browser-features` for the project's standard CSS, using the same targets. Report unsupported stylesheet syntaxes and any coverage gaps.

Include these checks in verification. Report the chosen targets, results, and limitations.
