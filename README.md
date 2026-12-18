# Everywhere I've been

A travel map with a pin for every place I've been and the trips coming next.
Plain HTML, CSS and JavaScript. No build step, so it runs straight on GitHub Pages.

## Add or change a place

Open `places.js` and copy a line in the `BEEN` list (places I've been) or the
`NEXT` list (trips coming up). Change the name, country, coordinates, dates and
note, then commit. The map, counts, countdowns and lists update on their own.

To find coordinates, right-click a spot in Google Maps and click the numbers
at the top of the menu to copy them.

## Put it online with GitHub Pages

1. Create a new repository on GitHub (for example `travel-map`).
2. Upload every file and folder from this project to it.
3. In the repository, open **Settings > Pages**.
4. Under **Build and deployment**, pick **Deploy from a branch**, choose `main`
   and `/ (root)`, then **Save**.
5. After a minute or two the site is live at
   `https://<your-username>.github.io/travel-map/`.

Opening `index.html` straight from your computer won't draw the map, because
browsers block loading the map file that way. It works once it's on GitHub Pages,
or with any local web server (`python3 -m http.server`).

## Credits

- Map shapes: Natural Earth, via [world-atlas](https://github.com/topojson/world-atlas) (ISC)
- [D3](https://d3js.org) and [topojson-client](https://github.com/topojson/topojson-client) (ISC)
