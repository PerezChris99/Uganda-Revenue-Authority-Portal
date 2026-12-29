# Netlify deployment

## Build configuration committed

The root `netlify.toml` configures:
- Build command: `npm run check && npm run build`
- Publish directory: `dist`
- Node.js major version: 22
- SPA history fallback: all client-side React Router URLs resolve through `index.html`
- Production, Deploy Preview and branch deploy build contexts

The `public/_redirects` and `public/_headers` files are copied by Vite into `dist` during the build. They provide direct-route fallback, baseline security headers, conservative caching for the entry document, and long-lived caching for hashed Vite assets. The site is marked `noindex` while it remains an unauthorised concept.

## Connect the repository in Netlify

A dedicated Netlify project must be linked to the GitHub repository. The current Netlify connection can create and inspect projects, but the available project-management action does not expose Git provider linking. Complete this one-time integration through the Netlify dashboard:

1. Open the `ura-revenue-authority-portal` project in Netlify.
2. Choose **Project configuration → Build & deploy → Continuous deployment → Link repository**.
3. Choose GitHub and authorise the Netlify GitHub App for `PerezChris99/Uganda-Revenue-Authority-Portal`.
4. Select the repository.
5. Set the production branch to `main` only when the final reviewed UI is merged there. Until that point, keep `perez` as the preview/branch-deploy branch.
6. In **Branches and deploy contexts**, enable a branch deploy for `perez` (or enable all branch deploys if that is the intended policy).
7. Confirm the detected settings match:
   - Base directory: repository root
   - Build command: `npm run check && npm run build`
   - Publish directory: `dist`
   - Node version: 22 (set in `netlify.toml`)
8. The visual-refresh draft PR #2 has produced a ready Deploy Preview for commit `3eccaac1c209f7c1b1a38f932ea74de30a40e778`: https://deploy-preview-2--ura-revenue-authority-portal.netlify.app/. The preview is not a production publish. Review the homepage, direct route refreshes, search, slideshow controls and mobile navigation on the preview before merge.

## CLI alternative

In a local clone of the repository with Node.js 22+ and a working npm registry:

```bash
npm install
npm run check
npm run build
npx netlify-cli login
npx netlify-cli link
npx netlify-cli deploy --build --context branch-deploy
```

For the first public production release, only after explicit release approval and all QA/legal/content gates pass:

```bash
npx netlify-cli deploy --build --prod
```

Do not use `netlify deploy --prod` as a shortcut on a Git-connected site without considering that the next push to the production branch replaces the manual deploy.

## Before public release

- Obtain written URA permission for brand, domain and public representation.
- Supply approved official imagery and protected assets only with permission, unaltered.
- Verify every tax rate, threshold, deadline, statutory reference and service requirement.
- Complete page-level Luganda and Kiswahili translation and independent review.
- Complete WCAG 2.2 AA manual review, full browser QA and measured Lighthouse runs.
- Remove the noindex restriction only after the site has been approved and is ready for public discovery.

## Current limitation

Netlify project created: `ura-revenue-authority-portal` (site ID `0d05ae15-25f7-4a93-85de-6d64392eeab8`). Its dashboard is https://app.netlify.com/projects/ura-revenue-authority-portal and its reserved primary URL is https://ura-revenue-authority-portal.netlify.app. The site currently has no deploy and no live content. GitHub repository linking is not exposed by the available Netlify actions, so complete the one-time GitHub connection described above. No deployment is considered successful until Netlify reports a ready deploy for commit `perez`.