# Book_A_Taxi Frontend

Book_A_Taxi is a responsive React starter that showcases a taxi ride booking experience. The project provides routed marketing pages, a dedicated booking flow, and baseline styling so future features can be layered in quickly.

## Features

- Multi-page layout with Home, About, Services, Booking, and Contact views
- Shared navigation and footer for consistent routing across the site
- Booking form with required-field checks, email format validation, and phone number sanity checks
- Accessible feedback for validation errors and confirmation messaging on submit
- Modern styling focused on readability across desktop and mobile breakpoints

## Getting Started

```bash
npm install
npm run dev
```

The development server runs on the default Vite port. Edit files within `src/` to iterate.

## Available Scripts

- `npm run dev` — start the Vite development server
- `npm run lint` — run ESLint across the project
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build locally

## Project Structure Highlights

- `src/pages/Home.jsx` — hero content with quick links into services and booking
- `src/pages/About.jsx` — company overview and key metrics
- `src/pages/Services.jsx` — catalog of ride options
- `src/pages/Booking.jsx` — booking form with client-side validation
- `src/pages/Contact.jsx` — support and office information

## Next Steps

- Connect the booking form to a backend endpoint or API gateway
- Add authentication for saved rider preferences and payment methods
- Expand validation with server-driven pricing or availability checks
