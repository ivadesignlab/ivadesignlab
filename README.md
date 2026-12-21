# IVA DESIGN LAB

Graphic Design · Prepress · Print Production

A minimal portfolio site with a self-managed project library.

## Editing projects

1. Open https://app.pagescms.org/ and sign in with GitHub.
2. Open the `ivadesignlab/ivadesignlab` repository.
3. Choose **Projects**.
4. Add a project, upload its image, choose a category and save.
5. Saving commits the update to GitHub. Once the site is deployed, the change appears after the deployment finishes.

Images are uploaded to `public/uploads` and served from `/uploads`.

## Deployment

This is a static site: publish the repository root with Cloudflare Pages using no build command and ` / ` as the output directory.
