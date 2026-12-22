# Precision Plumbing & Tile

The complete responsive site for Precision Plumbing & Tile Inc. The interactive commercial kitchen, X-ray and exploded views, 36 rendered fallback angles, guided video, service photos, before-and-after comparisons, service map, and van illustration are all served locally.

## Choose one way to install

**Existing repository.** Save the binary patch in Downloads. In a clean checkout of the supplied GitHub version, run the following commands. The binary patch includes the kitchen, images, fonts, and video. It leaves the original unused upload folders untouched.

```sh
git status --short
git switch -c precision-3d
patch_file="$HOME/Downloads/Precision-Plumbing-3D.patch"
git apply --check --binary "$patch_file" && git apply --binary "$patch_file"
```

**Fresh repository.** Extract the full ZIP and use the directory containing this README as the root. Include the hidden `.replit` and `.gitignore` files. The ZIP includes all source and assets needed to run this version. It omits the unused original Replit uploads. Skip the patch.

## Run locally

Use Node.js 20 or later and npm. Run commands from the directory containing `package.json`.

```sh
npm ci
npm run check
npm start
```

Open http://localhost:5000/ and http://localhost:5000/#contact. Stop the server with Ctrl+C. For subsequent work, `npm run dev` rebuilds and starts the same server. Restart it after editing. `PORT=5100 npm start` uses a different port.

## GitHub

For the existing checkout, review the changes on your branch before pushing.

```sh
git add -A
git diff --cached --stat
git commit -m "Launch interactive commercial kitchen and direct phone and email contact"
git push -u origin precision-3d
```

Merge the reviewed branch into the branch you want to import into Replit. For a fresh ZIP and an empty GitHub repository, use the initialization instructions GitHub provides. Run `git add -A` from the extracted root so that hidden files and media are included. Never commit dependencies or compiled output.

## Replit

Import the GitHub repository with `.replit` and `package.json` at the root. For an existing Replit project, sync the updated branch. If needed, run `npm ci` in its Shell once before using Run. The included configuration uses the following settings.

| Setting | Value |
| --- | --- |
| Runtime | Node.js 20 |
| Run button | `npm run dev` |
| Publishing target | Autoscale |
| Build | `npm ci --omit=dev && npm run build` |
| Run published site | `npm run start` |
| Host | `0.0.0.0` |
| Port | `PORT` or 5000, mapped to external port 80 |

Check the home page, the 3D tour, and the emergency banner in Preview before publishing. Verify any saved Publishing overrides against this table. Keep the current custom-domain connection on the existing deployment if you are updating it. Importing a separate project does not update DNS.

## Editing and verification

- `client/index.html` contains the header, hero, page sections, van clipping path, footer, and search metadata.
- `client/src/style.css` controls the responsive layout. The van uses its original illustration with a vector clip and respects reduced motion.
- `client/src/main.js` contains the camera controls, hotspot-to-service links, service descriptions, photography, and map interaction. `client/src/regions.js` contains the region outlines.
- `client/src/engine.js` and `client/src/kitchen.vert` / `kitchen.frag` contain the WebGL 2 renderer and shaders. `client/public/media/` holds the original model data, fallback views, media, and font license.
- `scripts/build.js` creates `dist/public`. Edit the source files and rebuild. The included Netlify configuration uses the same static directory.
- `server/` serves the built site with video seeking support. It accepts GET and HEAD only. There is no contact API, database, SMTP service, or required API key.
- `npm run check` rebuilds and tests contacts, private file isolation, model structure, gallery assets, fallback angles, and video byte ranges.

The primary number is 888-576-5557. The footer also lists (951) 318-4468. Email links open the visitor’s email app addressed to Tileman4you@aol.com. To change these details, update the HTML, service links in `main.js`, and contact assertions in `test/site.test.js`. The van artwork itself includes the primary number and license. The only input is the project comparison slider.
