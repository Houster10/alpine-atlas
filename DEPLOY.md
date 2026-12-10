# Publish Alpine Atlas with Cloudflare Pages

Alpine Atlas is a static site: it has no build step, server, or secret configuration. Keep the site files together at the repository root.

## Recommended: connect a GitHub repository

Git integration deploys the site automatically whenever you push an update.

1. Create a GitHub repository for this project. Make it private if you do not want the source files publicly browsable.
2. Add the files in this folder to the repository and push the default branch.
3. In Cloudflare, open **Workers & Pages**, create a Pages project, and connect the repository.
4. Choose **None** for the framework preset. Leave the build command empty and set the build output directory to `.`.
5. Deploy. The site will be available at the Pages address Cloudflare assigns, usually `<project-name>.pages.dev`.

Do not enter passwords, access tokens, or other credentials into project files or share them in chat.

## Important

- The app loads Leaflet and fonts from external CDNs and map tiles from OpenStreetMap. A visitor needs an internet connection to see the map background.
- Keep the OpenStreetMap attribution visible and follow the [OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/).
- A custom domain is optional and costs extra through a domain registrar.
- Cloudflare Direct Upload is an alternative for manual deployments, but Cloudflare does not let a Direct Upload project switch to Git integration later. Choose Git integration if you want automatic updates.
