# CIVARA — Psychology for wellbeing

A responsive, static website for CIVARA, built with HTML, CSS, and vanilla JavaScript. Open `index.html` directly or use VS Code Live Server to preview it.

## Configure WhatsApp

Open `js/script.js` and replace `COUNTRYCODEPHONENUMBER` in `WHATSAPP_PHONE` with the clinic's international phone number using digits only (country code included, with no `+`, spaces, or punctuation). For example, use the country code followed by the number. All booking and service enquiry links then open WhatsApp with a prefilled message.

The number was not supplied, so WhatsApp links show an on-page setup notice until it is configured.

## Brand images and clinic posters

The original CIVARA icon and text wordmark are used in the header and footer. Jaseela Thasneem P's supplied portrait is displayed in the consultant section at `assets/images/jaseela-thasneem.jpg`.

The Posters section features CIVARA's first social media post at `assets/images/civara-first-post.jpg` and reserves two more slots for clinic artwork. Add future poster images inside the remaining `.poster-art` elements in `index.html`, with descriptive `alt` text and captions.

## Contact form

The contact form validates the visitor's entries in the browser, but intentionally does not claim to send or save them. It is not connected to a backend. To receive enquiries, connect it to a secure form provider or a server endpoint, add appropriate consent and privacy information, and update the status handling in `js/script.js`. Do not collect or transmit sensitive personal information without suitable safeguards.

The contact location and phone details are placeholders because no clinic contact details were provided.
