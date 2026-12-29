# Jaswanth Srighakollapu

[View the portfolio](https://jaswanth6988.github.io/Portfolio-Website/)

![Portfolio preview](public/preview.jpg)

The homepage combines a draggable WebGL sculpture with four short product walkthroughs. **Play reel** in Selected work runs all four in sequence. Each project card also opens its own demo. Each demo uses fictional data and stays inside the browser. No customer calls, messages, applications or trades are submitted.

## Development

Run `npm ci` and `npm run dev`. For a root-domain production build, run `npm run build` and `npm start`.

- Update profile links, experience and education in `lib/data.js` and `components/About.jsx`.
- Edit the demo scripts in `lib/work.js` and their visuals in `components/Screens.jsx`.
- The shader in `lib/crystal.js` sweeps a fluted surface along three curves. The sculpture changes shape every two seconds. Click or tap it to pause or resume. Drag or use the left and right arrow keys to rotate. Browsers without WebGL use the wireframe renderer in `lib/field.js`. The component suspends animation outside the viewport and respects reduced motion.
- The player in `components/Player.jsx` uses one elapsed-time clock for the captions, controls and seekable animations in `app/screens.css`.
- The contact link opens a mail client. The copy control provides an alternative.

## Publishing

The default build serves the domain root on Vercel. GitHub Pages uses a separate static build with the repository path prefix.

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/Portfolio-Website'
npm run build
```

Publish the contents of `out/` at the root of `gh-pages`, including `_next/` and an empty `.nojekyll` file. Test direct navigation, the PDF download and all four demos under the repository prefix. Clear the environment variable before returning to local root-domain development.

Manrope is distributed under the SIL Open Font License. See [the included license](public/fonts/Manrope-LICENSE.txt).
