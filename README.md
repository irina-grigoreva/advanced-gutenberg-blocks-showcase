# Advanced Gutenberg Blocks Showcase

![WordPress](https://img.shields.io/badge/WordPress-6.0%2B-3858e9)
![PHP](https://img.shields.io/badge/PHP-7.4%2B-777bb4)
![License](https://img.shields.io/badge/license-GPL--2.0--or--later-green)
![Blocks](https://img.shields.io/badge/Gutenberg-3%20custom%20blocks-111827)

A portfolio WordPress plugin demonstrating custom Gutenberg blocks, block attributes, Inspector Controls, responsive styling, and accessibility-focused frontend markup.

## Overview

Advanced Gutenberg Blocks Showcase is a standalone demo plugin built for public GitHub portfolio use. It contains original demo content only and does not depend on private APIs, client data, custom post types, ACF fields, external services, or production business logic.

The plugin registers three static Gutenberg blocks under the `portfolio-blocks` namespace and ships compiled build assets so it can be installed directly in a local WordPress environment.

## Features

-   Three custom Gutenberg blocks registered from `block.json` metadata.
-   React-based editor interfaces using WordPress block editor components.
-   InspectorControls for block-specific settings.
-   Static frontend output with semantic HTML.
-   Responsive SCSS compiled by `@wordpress/scripts`.
-   Defensive PHP block registration with build-file existence checks.
-   No runtime JavaScript dependency for FAQ interactions.

## Blocks Included

### CTA Block

-   Editable heading, description, button text, and button URL.
-   New-tab toggle with safe `rel` handling.
-   Alignment controls.
-   Background and text color controls.
-   Frontend button renders only when link text and a safe URL are present.

### FAQ Block

-   Editable list of question and answer items.
-   Add and remove controls in the editor.
-   Frontend uses native `details` and `summary` elements.
-   Items without a question are not rendered, preserving semantic markup.

### Card Grid Block

-   Editable cards with title, text, and decorative icon style.
-   Add and remove controls in the editor.
-   Column settings for 2, 3, or 4 columns.
-   Responsive grid layout with spacing controls.
-   Decorative icon classes are restricted to a known whitelist.

## Tech Stack

-   WordPress
-   Gutenberg Block Editor
-   React
-   `@wordpress/scripts`
-   JavaScript
-   SCSS/CSS
-   PHP

## Requirements

-   WordPress 6.0 or later
-   PHP 7.4 or later
-   Node.js and npm for development builds

## Installation

1. Copy this folder into `wp-content/plugins/advanced-gutenberg-blocks-showcase`.
2. Activate **Advanced Gutenberg Blocks Showcase** in the WordPress admin.
3. Open the block editor and search for CTA Block, FAQ Block, or Card Grid Block.

The repository includes compiled `build/` assets. Running npm is only required when modifying source files.

## Development

Install dependencies:

```bash
npm install
```

Start a development build:

```bash
npm run start
```

Create a production build:

```bash
npm run build
```

Run JavaScript linting:

```bash
npm run lint
```

Format source files:

```bash
npm run format
```

## Quality Checks

The current project has been checked with:

```bash
npm run lint
npm run build
npm audit --omit=dev
php -l advanced-gutenberg-blocks-showcase.php
php -l includes/register-blocks.php
```

Continuous integration is configured in `.github/workflows/ci.yml` to run linting, production dependency audit, asset build, and PHP syntax checks on pushes and pull requests.

## Screenshots

### Frontend Overview

![Frontend desktop overview](screenshots/frontend-desktop.png)

### Editor Overview

![Editor overview](screenshots/editor-overview.png)

### CTA Inspector Controls

![CTA inspector controls](screenshots/cta-inspector-controls.png)

### FAQ Expanded State

![FAQ expanded state](screenshots/faq-expanded-state.png)

### Responsive Card Grid

![Card grid desktop](screenshots/card-grid-desktop.png)

![Card grid mobile](screenshots/card-grid-mobile.png)

## Accessibility Notes

-   CTA links are only rendered when both link text and a safe URL are present.
-   CTA links opened in a new tab include `rel="noreferrer noopener"`.
-   FAQ interactions use native `details` and `summary` behavior without custom JavaScript.
-   FAQ items without a question are not rendered on the frontend.
-   Decorative SVG icons are marked with `aria-hidden="true"` and `focusable="false"`.
-   No positive `tabindex` values are used.
-   Headings follow predictable section-level markup.

## Security And Privacy Notes

-   The plugin does not register REST API endpoints.
-   The plugin does not read or write private data.
-   The plugin does not call external APIs.
-   The plugin does not depend on client-specific post types, taxonomies, fields, domains, images, or copy.
-   CTA URL output is restricted to common safe URL patterns.
-   Card icon class names are restricted to a known whitelist.

## Project Structure

```text
advanced-gutenberg-blocks-showcase/
  advanced-gutenberg-blocks-showcase.php
  includes/
    register-blocks.php
  src/
    blocks/
      cta-block/
        block.json
        edit.js
        save.js
        style.scss
        editor.scss
      faq-block/
        block.json
        edit.js
        save.js
        style.scss
        editor.scss
      card-grid-block/
        block.json
        edit.js
        save.js
        style.scss
        editor.scss
  build/
  screenshots/
    README.md
  scripts/
    copy-block-metadata.js
  webpack.config.js
  .github/
    workflows/
      ci.yml
  package.json
  README.md
  RELEASE_CHECKLIST.md
  LICENSE
  .gitignore
```

## What This Project Demonstrates

-   Custom Gutenberg block development.
-   React-based block editor UI.
-   InspectorControls.
-   Dynamic attributes.
-   Semantic frontend markup.
-   Responsive styles.
-   WordPress plugin architecture.
-   Build tooling with `@wordpress/scripts`.
-   Public-demo code hygiene without client data.

## License

GPL-2.0-or-later.
