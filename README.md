# Wander — Hunza Valley Tourism App

An academic group project exploring a cross-platform tourism application for Hunza Valley, Pakistan.

## Technology stack
Ionic React, React, TypeScript, Vite, Capacitor, Axios, PHP and MySQL/MariaDB. Cypress and Vitest tooling is included.

## Features
- Demo login and navigation
- Explore, booking and services screens (prototype interfaces)
- Review creation, retrieval, editing and deletion, with image uploads

## Local setup
Install Node.js and run `npm ci` followed by `npm run dev` from the project root. For the review features, configure a local PHP/MySQL server, create the `wander_app` database and import `wander_app.sql`. The frontend currently expects PHP endpoints at `http://localhost/travelapp/backend/`. Configure your local server accordingly and ensure the uploads directory is writable. Demo login: `test@example.com` / `password123` (not real authentication).

## Limitations
Academic prototype only; not production-ready. The original PHP code has SQL injection risks, unrestricted upload handling, missing authorization and local database settings. Do not expose the backend publicly. Booking and services are prototype screens. Native Android/iOS project folders and installed dependencies are omitted. This portfolio copy removes sample reviews and uploaded images; it has not been runtime-tested.

## Credits
Developed as a university group project. Individual contributions should be documented before public release.

## My Contribution

As the originator of the Wander application concept, I contributed
to the project's planning, design direction and technical development
requirements.

My responsibilities included:

- Conceptualising the tourism application and its purpose.
- Defining functional and non-functional requirements.
- Establishing the project scope and core functionalities.
- Contributing to application design and user experience planning.
- Addressing application security and data privacy considerations.
- Preparing technical documentation and project reports.
- Contributing to the group project presentation.

This project strengthened my skills in requirements engineering,
application planning, security awareness, technical documentation
and collaborative software development.


## Application Screenshots

### Explore Hunza
![Explore Hunza](screenshots/explore.png)

### Tourism Services
![Services](screenshots/services.png)

### Trip Booking
![Booking](screenshots/booking.png)

### Review Management
![Reviews](screenshots/reviews.png)

### Mobile Application

<p align="center">
  <img src="screenshots/mobile-explore.png" width="30%">
  <img src="screenshots/mobile-services.png" width="30%">
  <img src="screenshots/mobile-booking.png" width="30%">
</p>
