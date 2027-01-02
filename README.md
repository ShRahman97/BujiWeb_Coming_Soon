# Buji Website

Static HTML and CSS for the Buji website, with browser-side JavaScript for interactive elements.

## Local preview

Clone or download the repository, then serve its root directory with any static web server. For example, if Python 3 is installed:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ in your browser.

## Page structure

- `index.html` — homepage, treatment overview and contact options
- `how-it-works.html` — patient journey
- `safety.html` — safety information
- `about-us.html` and `careers.html` — company information
- `privacy.html` and `terms.html` — legal pages
- `style.css` — shared styling; page-specific CSS lives alongside its HTML
- `navigation.js` — shared mobile menu behaviour for Home, How it works, Safety, About Us, and Careers

## Before publishing

Check desktop and mobile layouts, navigation, image loading, and keyboard access. Verify contact and app-download links before release. Test forms with an authorised test procedure; do not submit patient information as a test.

Keep the homepage logo and hero images eager-loaded; images in lower sections can use native lazy loading.

## Homepage metadata and links

- Keep the page title, description and Open Graph title/description in the `<head>` of `index.html` aligned with the visible homepage copy.
- Before release, replace every `YOUR_APP_ID` placeholder in the App Store links with the verified listing ID and test the links on a phone. Do not infer the ID from the app name.

## Mobile navigation checks

- On each of the five main navigation pages, at widths of 768px or less, open the menu using Enter or Space on the menu button. Tab through the links, then press Escape; focus should return to the menu button.
- The current page should be announced by a screen reader. With the menu closed, Tab should skip the hidden navigation links. Resize above 768px to confirm that the desktop navigation is available again.

## Carousel checks

- Pause the homepage carousel and scroll horizontally to reach all four cards. Resume playback and confirm that the strip animates once, without accelerating.
- Enable the operating system's reduced-motion setting and reload: the carousel should start in manual-scroll mode. Keyboard focus on the scrolling region should also pause playback.

## Question dialog checks

- Open the question dialog with the keyboard: focus should move to the first name field. Tab and Shift+Tab should cycle within the visible dialog controls, not the page behind it.
- Select Cancel, use the close button, press Escape, or click the shaded backdrop. Each should close the dialog and return focus to the question button. These checks do not require sending a form submission.
