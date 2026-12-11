# CIVARA — Psychology for wellbeing

A responsive, static website for CIVARA, built with HTML, CSS, and vanilla JavaScript. Open `index.html` directly or use VS Code Live Server to preview it.

## Configure WhatsApp

The clinic's WhatsApp number is configured in `js/script.js` as `WHATSAPP_PHONE`, using international format and digits only. Update it there if the number changes. Booking and service enquiry links open WhatsApp with a prefilled message. Submitting the contact form opens a booking draft containing the visitor's details; the visitor reviews and sends it in WhatsApp. The site does not store or send form details.

## Brand images and clinic posters

The original CIVARA icon and text wordmark are used in the header and footer. Jaseela Thasneem P's supplied portrait is displayed in the consultant section at `assets/images/jaseela-thasneem.jpg`.

The Posters section features CIVARA's first social media post at `assets/images/civara-first-post.jpg` and reserves two more slots for clinic artwork. Add future poster images inside the remaining `.poster-art` elements in `index.html`, with descriptive `alt` text and captions.

## Contact form

The contact form validates entries in the browser and opens a prefilled WhatsApp message. It does not submit to a backend or store details. Visitors should avoid including sensitive health information.
