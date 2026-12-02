# AbdouStore — Minecraft schematic website

This is a static website starter. It runs without a build step, framework, or coding software.

## Files
- `index.html` — page structure
- `styles.css` — dark green design and responsive layout
- `app.js` — demo catalogue, search, filters, details, materials and download links
- `assets/` — favicon and a simple site icon

## Preview on your computer
1. Download and unzip the folder.
2. Open the unzipped `abdoustore-website` folder.
3. Double-click `index.html`. It should open in your browser.

## Upload to GitHub
1. Open your GitHub repository.
2. Select **Add file** → **Upload files**.
3. Open the unzipped `abdoustore-website` folder on your computer.
4. Select `index.html`, `styles.css`, `app.js`, and the `assets` folder. Upload the contents, not an extra nested folder.
5. Scroll down and click **Commit changes**.

The repository root should contain `index.html`, `styles.css`, `app.js`, and `assets/`.

## Add your own builds
Open `app.js` in a text editor (Notepad on Windows or TextEdit in plain-text mode on Mac). Find the `const BUILDS = [` section. Each object is one build. Copy an existing object, paste it before the closing `];`, then change its values.

Fields:
- `id`: unique lowercase ID, use hyphens, e.g. `"my-new-farm"`
- `name`: build title
- `category`: `"farm"`, `"base"`, or `"redstone"`
- `description`: short summary
- `version`: Minecraft version tested
- `difficulty`: `"Easy"`, `"Medium"`, or `"Hard"`
- `size`: `"Small"`, `"Medium"`, or `"Large"`
- `status`: `"free"` or `"premium"`
- `icon`: a simple symbol for the demo artwork
- `art`: two colour values for the placeholder artwork
- `featured`: `true` or `false`
- `materials`: list of `[["Material name", "quantity"], ...]`
- `notes`: build instructions or notes
- `download`: direct URL to your downloadable schematic file, or `""` until ready

For a free build, paste a shareable download URL into `download`. Make sure the file is intended for public download and test the link in a private/incognito browser window. Never put passwords, private information, or secret keys in this file.

## Add real screenshots
This starter uses CSS placeholder artwork, so it does not pretend the demo entries are real builds. To add your own images:
1. Put your image files in a folder such as `assets/images/`.
2. In `app.js`, add an `image` field to a build, e.g. `image: "assets/images/my-farm.jpg",`
3. In `cardMarkup`, replace the card image markup with an image element when `build.image` exists. (If you want, ask ChatGPT to make this change for you after you've added your images.)

## Important notes
- The sample build names, material counts, versions and descriptions are demo content. Verify and replace them before publishing.
- The premium badge is only a catalogue label. No payments, accounts or protected downloads are implemented.
- This is an independent fan project and is not affiliated with Mojang or Microsoft.
- For a real shop later, involve a parent/guardian and use a payment provider whose age and seller rules are followed. Do not collect card details yourself.
