# Kesar Bakes – EdVyro Web Development Task 2

A responsive, single-page landing page for the fictional Kesar Bakes home bakery in Indore.

## Files
- `index.html` – page structure and content
- `style.css` – responsive layout and visual styling
- `script.js` – menu cards, category filters, mobile navigation and enquiry form validation

## Add the project images
Copy/convert the supplied images into the `images` folder using these exact filenames:
- `hero.webp`
- `cakes.webp`
- `cookies.webp`
- `brownies-cupcakes.webp`
- `banana-bread.webp`
- `kesar-bakes-mark.svg` (provided in the project pack)

The HTML references the image files above. Follow `images/image_guide.md` to resize and compress the raw images.

## Run locally
Open the folder in VS Code, install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

## Important
The enquiry form validates the fields and prepares a message locally. It does not send or store personal data. Do not add a real phone number or street address to this fictional project.

## Before submission
- Test at 360px, 768px and 1280px widths.
- Check image paths and alt text.
- Add phone and laptop screenshots to this README.
- Publish with GitHub Pages or Netlify and add the live link here.

### Live Website

[Visit Kesar Bakes](https://ragavi-bot.github.io/Kesar-Bakes---Bakery-Website/)

## Accessibility and Performance Capstone

### Lighthouse Before and After Results

| Category | Before | After |
|---|---:|---:|
| Performance | 87 | 97 |
| Accessibility | 96 | 100 |
| Best Practices | 96 | 100 |
| SEO | 100 | 100 |

### Improvements Made
- Improved text and background colour contrast for better readability.
- Added a custom Kesar Bakes favicon and linked it in the HTML document.
- Added descriptive alternative text to images.
- Added width and height attributes to images to reduce layout shifts.
- Optimised images using WebP format and responsive image sizes.
- Added accessible form labels and matching input IDs.
- Added visible keyboard focus indicators.
- Added a meta description for SEO.
- Reduced unnecessary Google Fonts weights to improve loading performance.
- Improved responsive layouts for mobile, tablet and desktop screens.


### Audit Reports
- Before: [Lighthouse Before Report](audit/lighthouse-before.html)
- After: [Lighthouse After Report](audit/lighthouse-after.html)

### Mobile Screenshot

![Kesar Bakes Mobile View](kesar-bakes-mobile.png)

### Desktop Screenshot

![Kesar Bakes Desktop View](kesar-bakes-desktop.png)

### Manual Accessibility and Responsiveness Testing

- [x] Tested website at 360px mobile width.
- [x] Checked for unwanted horizontal scrolling.
- [x] Tested keyboard navigation using Tab and Shift + Tab.
- [x] Checked visible keyboard focus indicators.
- [x] Tested keyboard activation using Enter.

