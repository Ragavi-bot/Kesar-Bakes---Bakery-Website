# Enquiry form specification

The bakery wants enquiries, not online payment. Every field needs a visible <label>.

| Field | Type | Required | Rule | Error message (show next to the field) |
|---|---|---|---|---|
| Your name | text, autocomplete="name" | yes | 2-60 characters | "Please enter your name." |
| Phone (WhatsApp) | tel, autocomplete="tel", inputmode="tel" | yes | 10 digits; spaces, dashes and +91 allowed | "Enter a 10-digit phone number." |
| Email | email, autocomplete="email" | no | a valid email if given | "Check the email address." |
| What would you like? | select (the menu) | yes | one item | "Choose an item." |
| Quantity | number, min 1, max 20 | yes | whole number 1-20 | "Choose between 1 and 20." |
| Date needed | date | yes | today or later; custom cakes at least tomorrow (24 hours' notice) | "Custom cakes need 24 hours' notice." |
| Delivery or pickup | radio group in a fieldset with a legend | yes | one choice | "Choose delivery or pickup." |
| Delivery address | textarea, autocomplete="street-address" | only for delivery | 10-200 characters | "Add the delivery address." |
| Message | textarea | no | up to 500 characters | |

## Behaviour
- Use HTML attributes first (required, type, min, max, maxlength). Task 3 adds JavaScript checks.
- Show the delivery note near the delivery option: "Free delivery within 5 km on orders above ₹800."
- After a successful send, show a thank-you message that says when they will hear back (for example "We reply on WhatsApp within a day").
- Where to send it (pick one and say which in the README): Netlify Forms (add `data-netlify="true"` and a `name`),
  Formspree, or a `mailto:` link as the simplest fallback. Check the service's current free limits.
- Never ask for payment details in this form.
