## Frontend Network Findings

- **HTML**
  - Loading `http://localhost:3000` triggers a single request for `public/index.html`.
  - That minimal document provides the `<div id="root">` mount point where React renders.

- **CSS**
  - No standalone `.css` files appear in the Network tab because CRA injects styles via JavaScript.
  - All styling ships inside the main bundle, so there are zero additional CSS fetches.

- **JavaScript**
  - One bundle at `/static/js/bundle.js` delivers the full React app plus embedded CSS.
  - The bundle also references the React logo SVG as the only extra asset.
  - Hot reloading relies on the `ws://localhost:3000/ws` WebSocket connection that opens automatically.

