# Màntis Labs website

Source export of the private website as of 27 December 2026 (version 4). This is a static HTML, CSS and JavaScript project. There is no backend, framework, Node dependency or build step.

## Run locally

1. Extract the ZIP and open the `mantis-labs-website` directory in your editor (for example, VS Code).
2. From its terminal, run:

   ```bash
   python3 -m http.server 8000 --directory dist
   ```

3. Open <http://localhost:8000> (the Labs homepage). The product page is at <http://localhost:8000/mantis.html>.
4. Press Ctrl+C in the terminal when finished.

Serve the `dist` directory as the web root, rather than opening the HTML files by double-clicking. The site uses root-relative navigation links. For hosting under a subdirectory (such as GitHub Pages at `/repository-name/`), change the relevant root-relative `href` values to relative URLs. For a static host at a domain root, simply set `dist` as the publish directory. No build command is needed.

## Source structure

```text
dist/
  index.html          Labs homepage
  mantis.html         Dedicated Màntis product page
  style.css           Shared visual design and typography
  mantis.css          Product-specific layout and styles
  site.js             Homepage navigation, tabs, notes and enquiry draft
  mantis.js           Product navigation and illustrative scenario controls
  assets/
    hero.webp         Homepage visual (concept imagery)
    glasses.webp      Product concept render
    mantis-lifestyle.webp   Illustrative lifestyle image
    mark.svg          Emblem traced from the supplied logo blueprint
    wordmark.svg      Geometric wordmark traced from the blueprint
    fonts/
      Jost-Variable.ttf
      OFL-Jost.txt    Font licence
```

The self-hosted Jost typeface is distributed under the SIL Open Font License 1.1; its copyright notice and full license are included. The custom wordmark remains an SVG.

The enquiry form prepares a local draft only; it does not transmit messages, collect leads, or store submissions. The source represents a research-stage concept; illustrations and interaction scenarios are not actual device performance or validation evidence.

This export contains the website files, not any hosting account credentials, Git history or access policy. Keep a private repository if you want the source to remain private. Publishing the source on a different host is separate from the privacy settings of the current preview.
