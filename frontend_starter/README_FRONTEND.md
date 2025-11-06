# Frontend (Angular) - Starter files & instructions

This folder contains starter standalone components and services. To create a working Angular application and use these files:

1. Make sure you have Node.js (>=18) and Angular CLI installed:
   - `npm install -g @angular/cli`

2. Create a new Angular app that uses standalone components:
   - `ng new ads-client --standalone --routing=false --style=scss`
   - `cd ads-client`

3. Replace (or merge) the generated `src/app` folder with the `src/app` folder provided in this zip (`frontend_starter/src/app`).

4. Add the Google Maps JS API script to `src/index.html` (replace YOUR_API_KEY):
   `<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places"></script>`

5. Update the API base URL in `src/app/services/ad.service.ts` if your backend runs on a different port (default: https://localhost:5001 or http://localhost:5000).

6. Install dependencies and run:
   - `npm install`
   - `ng serve`

Notes:
- The `map-selector.component.ts` uses the Google Maps JS API loaded globally. Put your API key in `index.html` as described above.
- These starter files are intentionally minimal and focus on structure for the test assignment:
  - Ads list + search/filter
  - Ad form (create/edit)
  - Map selector (pick location on map)
