# AbdouStore — Minecraft Schematics

A simple static website with a dark theme, green accent and a search bar. The catalogue starts empty: add your own schematics to `app.js`.

## Preview
1. Unzip this folder.
2. Open `abdoustore-website`.
3. Double-click `index.html`.

## Add a schematic

You need:
- A `.litematic` file (or another schematic file format you want to share).
- A screenshot of the build (optional, but recommended).
- Its name, category, short description and Minecraft version.

### 1. Add the download file
1. In the website folder, create a folder named `downloads`.
2. Put your schematic file in it, for example `iron-farm.litematic`.
3. The path will be `downloads/iron-farm.litematic`.

### 2. Add a screenshot (optional)
1. Create `assets/images`.
2. Put a picture in it, for example `iron-farm.jpg`.
3. The path will be `assets/images/iron-farm.jpg`.

### 3. Add its information
1. Open `app.js` with Notepad.
2. Find `const SCHEMATICS = [`.
3. Copy this example and paste it between the square brackets:

```js
{
  id: "iron-farm",
  name: "Iron Farm",
  category: "Farm",
  description: "A compact iron farm for survival worlds.",
  version: "Java 1.21.1",
  difficulty: "Easy",
  image: "assets/images/iron-farm.jpg",
  download: "downloads/iron-farm.litematic"
}
```

4. Replace the example details with your own. Keep the quotation marks and commas.
5. Save `app.js`, then refresh `index.html` in your browser.

For multiple schematics, put a comma after each object, then add the next object.

## What appears on the website
- Search matches the schematic name, category, description, Minecraft version and difficulty.
- Clicking a result opens its details.
- The download button links to the file in the `downloads` folder.
- There is no materials list.

## Update GitHub
Whenever you change the website, upload the changed files/folders to the same GitHub repository and commit the changes. If you add a new schematic, upload its `.litematic` file, optional screenshot, and updated `app.js` too.

## Important
- GitHub Pages is a static website host. Anyone who can access the site can access files linked for download. Only upload files you are allowed to share publicly.
- Test each download and screenshot path before publishing.
- The site is an independent fan project and is not affiliated with Mojang or Microsoft.
