# Pretty Princess: Demo Online Shop

A demo online shop built with React.

**Live site:** https://tgi-tech.github.io/PrettyPrincessDevopsDeployment/

## Features

- Catalog with search and category filter
- Product pages
- Cart with quantities, remembered in the browser
- Demo checkout and order history
- Works on phones and desktops

This is a demo: products and prices are examples, no payment is taken, and nothing leaves your browser. A real shop would need a server for accounts, stock and payments.

## Technologies

React 18, React Router 6 and Bootstrap 5, built with Create React App and tested with React Testing Library. Hosted on GitHub Pages.

## Run it

You need [Node.js](https://nodejs.org/) and npm.

```bash
git clone https://github.com/TGI-Tech/PrettyPrincessDevopsDeployment.git
cd PrettyPrincessDevopsDeployment/Frontendprettyprincess
npm ci
npm start
```

The app opens at http://localhost:3000.

| Command | Purpose |
|---|---|
| `npm test` | Run the tests |
| `npm run build` | Create a production build in `build/` |

## Deployment

The `gh-pages` branch holds the production build that GitHub Pages serves. To update the site, build the app and replace that branch's files with the contents of `build/`.

## Author

Guy Roger Tchoffo · [Portfolio](https://tgi-tech.github.io/guytchoffo.github.io/)
