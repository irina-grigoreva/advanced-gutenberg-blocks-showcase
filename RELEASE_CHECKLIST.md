# Release Checklist

Use this checklist before publishing the plugin or tagging a release.

## Local Verification

- [ ] Run `npm install`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Run `npm audit --omit=dev`.
- [ ] Run `php -l advanced-gutenberg-blocks-showcase.php`.
- [ ] Run `php -l includes/register-blocks.php`.

## WordPress Verification

- [ ] Activate the plugin without PHP warnings or notices.
- [ ] Confirm CTA Block appears in the block inserter.
- [ ] Confirm FAQ Block appears in the block inserter.
- [ ] Confirm Card Grid Block appears in the block inserter.
- [ ] Save and reload a post containing all blocks with no block validation errors.
- [ ] View the frontend and confirm styles load from production build assets.
- [ ] Test desktop, tablet, and mobile widths.

## Accessibility Verification

- [ ] Navigate interactive controls with a keyboard.
- [ ] Confirm CTA buttons have visible focus states.
- [ ] Confirm FAQ disclosure works without custom JavaScript.
- [ ] Confirm decorative SVGs are hidden from assistive technology.
- [ ] Confirm no empty links or positive `tabindex` values are present.
- [ ] Run Lighthouse accessibility checks on a demo page.

## GitHub Presentation

- [ ] Add high-quality screenshots to `screenshots/`.
- [ ] Add screenshots to the README.
- [ ] Add repository description and topics.
- [ ] Pin the repository on the GitHub profile.
- [ ] Ensure commit messages are descriptive and professional.
- [ ] Confirm no client names, private URLs, credentials, or proprietary content are present.
