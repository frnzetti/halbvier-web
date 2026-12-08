# halbvier-web

The website of the iOS app „Halb vier“: help and contact for parents, the privacy policy and the legal notice. It serves as the app's support and privacy URL in the App Store.

Plain static HTML, served by GitHub Pages from `main`:

- `index.html`: help and contact
- `datenschutz/index.html`: privacy policy
- `impressum/index.html`: legal notice
- `site.css`, `farbwelt.js`, `icon.svg`, `fonts/` (Fredoka and Lexend, SIL Open Font License, see `fonts/OFL.txt`)

The site sets no cookies and loads nothing from third parties. Its one script, `farbwelt.js`, takes on the app's Farbwelt from the address after „#“ (`datenschutz/#farbwelt=wiese`), which no server sees, and colours the page with the tokens in `site.css`. The pages are designed in the Claude design project „Halb 4“ (pages „Halb vier - Website …“); change them there first, then here.
