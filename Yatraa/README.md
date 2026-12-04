# Yatraa — Plan Smarter. Travel Better.

**Yatraa** is a complete, budget-first smart travel planning web platform built as a B.Tech Computer Science Engineering Minor Project (2026–27) at **Lakshmi Narain College of Technology Excellence, Bhopal** (Affiliated to **RGPV, Bhopal**), under the supervision of **Dr. Sandeep Dubey**.

## Project Team
- **Harsh Gupta** — 0176CS241089
- **Harsh Gupta** — 0176CS241088
- **Harshit Kumar** — 0176CS241093

## Features Included (Milestones 2–9 Integrated)
1. **Cinematic Homepage (`index.html`):** Full-bleed destination photography, quick-fill sample scenarios (*Bhopal → Jaipur*, *Indore → Pachmarhi*, *Bhopal → Goa*), group vs. per-person budget calculation, and destination preview carousels.
2. **Destination Explorer (`explore.html` & `destination.html`):** All 20 Indian destinations with search, category filters, sorting, interactive OpenStreetMap views, live Open-Meteo weather forecasts, local food spots, and arrival hubs.
3. **Connected Trip Planner (`planner.html`):**
   - Intercity Transport Comparison (Train, Bus, Flight) with boarding/arrival hubs and official search links.
   - Station-to-Hotel Transfer estimator with distance, duration, local modes, and map links.
   - Budget, Value-for-Money, and Premium stay selection.
   - Local Mobility & Daily Bike/Scooter Rental calculator.
   - Location-clustered day-wise itinerary with Add, Remove, and Regenerate controls.
   - Live 10-category Chart.js Budget Engine with **Auto-Fit Budget** optimization.
4. **Printable Roadmap & Saved Trips (`trip-details.html`, `saved-trips.html`, `login.html`, `signup.html`, `profile.html`):** Persistent `localStorage` trip saving, browser print/PDF export, and demo account management.

## VS Code Live Server Setup Guide
1. Extract `Yatraa-Complete-Platform.zip` to your computer.
2. Open the extracted `Yatraa` folder in **VS Code** (`File → Open Folder...`).
3. Install the **Live Server** extension (`ritwickdey.LiveServer`).
4. Right-click `index.html` and select **"Open with Live Server"**.

## API & Data Transparency
- **No Private API Keys:** Zero secret keys are required or stored.
- **Public Services:** Open-Meteo (live weather), OpenStreetMap + Leaflet (maps), and Wikimedia Commons (verified photography with credits).
- **Honest Labelling:** `LIVE`, `CURATED`, and `ESTIMATE` badges distinguish live weather feeds from indicative fare/stay estimates.
