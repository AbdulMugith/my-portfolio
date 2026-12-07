# Mustapha Abdul Mugith Simli Portfolio

A responsive, accessible personal portfolio built with HTML, CSS and JavaScript.

## Run locally

Open `index.html` directly in a browser, or start a local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

- `index.html` - semantic page content and metadata
- `css/style.css` - design system, layouts and responsive styles
- `js/script.js` - navigation, theme, reveal effects and form validation
- `assets/images/` - profile placeholder and favicon
- `assets/documents/` - place a downloadable CV PDF here

## Maintenance

### Profile image

Replace `assets/images/profile-placeholder.svg` with your preferred image, keeping a descriptive `alt` value in `index.html`.

### CV

Add `assets/documents/mustapha-abdul-mugith-simli-cv.pdf`, then replace the disabled `Download CV` button in `index.html` with an anchor to that file and remove the `disabled` attribute.

### Project links

In the StudyHub project card, replace the disabled placeholder buttons with links to the real live demo and source code when URLs are available. Do not add links until the destinations are active.

### Social links

The GitHub and LinkedIn URLs are configured in `index.html` and `js/script.js` is not used for them. Update all matching footer and hero links together.

### Contact form

The form validates input locally but does not deliver messages. Connect it to a real backend endpoint or email service such as Formspree, then update the submit handler in `js/script.js`. Until that integration exists, the form clearly reports that delivery is not configured.
