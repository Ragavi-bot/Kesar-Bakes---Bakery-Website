# Kesar Bakes colours: contrast check

Worked out with the WCAG formula. Body text needs 4.5:1; large text (24 px, or 19 px bold) needs 3:1.

| Text | Background | Ratio | Use |
|---|---|---|---|
| cocoa #4A2C21 | cream #FFF6E9 | 11.72:1 | body text OK (4.5:1) |
| cocoa #4A2C21 | saffron #E8A33D | 5.82:1 | body text OK (4.5:1) |
| cocoa #4A2C21 | white #FFFFFF | 12.55:1 | body text OK (4.5:1) |
| leaf #5C8D4F | cream #FFF6E9 | 3.65:1 | large text only (3:1) |
| leaf #5C8D4F | white #FFFFFF | 3.90:1 | large text only (3:1) |
| saffron #E8A33D | cream #FFF6E9 | 2.01:1 | decoration only |
| saffron #E8A33D | white #FFFFFF | 2.16:1 | decoration only |
| cream #FFF6E9 | leaf-dark #3E6B34 | 5.84:1 | body text OK (4.5:1) |
| leaf-dark #3E6B34 | cream #FFF6E9 | 5.84:1 | body text OK (4.5:1) |

## What this means
- Use **cocoa** for text on cream, white and saffron. Saffron buttons take cocoa text, not white.
- **Saffron** is for backgrounds, borders and icons, never for text on cream or white.
- **Leaf** passes only for large text. For small green text or green buttons with cream text, use a darker leaf such as #3E6B34 (worked out above).
- Check your own pairs with the browser (DevTools colour picker shows the ratio) or the WebAIM contrast checker.
