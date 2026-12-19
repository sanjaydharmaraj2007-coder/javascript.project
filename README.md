# Evently — Event Management Website

A responsive front-end event discovery and management project built with **HTML, CSS and vanilla JavaScript**.

## Features

- Modern responsive landing page and event cards
- Search events by name, venue or category
- Filter by Music, Technology, Art & Culture and Food
- Sort events by date and ticket price
- Save / unsave events (persisted with `localStorage`)
- Saved-events view
- Event details modal
- Demo ticket booking interaction
- Create and publish an event using a validated form
- Light / dark theme (persisted with `localStorage`)
- Mobile navigation and toast notifications

## Project structure

```text
event_management_website/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally

1. Download and extract the ZIP file.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the **Live Server** extension.
4. Explore events, save favourites and try creating an event.

No package installation or build process is required.

## Notes

- The sample events are demonstration data.
- Ticket booking is a front-end demo; it does not process payments or create real reservations.
- Events created through the form are stored in the current page session and are not sent to a server.
- Event photos and Google Fonts are loaded from external services, so an internet connection is needed for those assets.

## Possible future upgrades

- Backend with Node.js / Express and a database
- User sign-up, login and organizer dashboard
- Real ticket inventory and payment gateway
- Email confirmations and QR-code tickets
- Admin approval and event analytics
