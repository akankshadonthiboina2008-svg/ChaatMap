# ChaatMap

ChaatMap is a responsive street-food hygiene guide for Hyderabad. It helps users explore roadside vendors, compare hygiene scores, view food trails, and submit crowd-sourced reviews.

## Features

- Interactive Leaflet map with clustered vendor markers
- Search and filters for area, specialty, FSSAI verification, RO water, and open status
- Sorting by hygiene score, lowest price, or number of reviews
- Vendor details, dish menus, hygiene breakdowns, photos, and reviews
- Structured hygiene ratings for water, covered food, gloves/headgear, and surroundings
- Review submission with optional photo, FSSAI observation, and hygiene lapse reporting
- Curated walking trails across Hyderabad
- Responsive list and map views for mobile and desktop
- Browser-local persistence for user submissions and open-status reports

## Hygiene Score

Each vendor score uses a weighted average from 1 to 5:

```text
Score = (0.40 x Water) + (0.25 x Covered Food)
      + (0.20 x Gloves) + (0.15 x Surroundings)
```

Vendor cards and map markers display the resulting average. A score of 4.5 or higher qualifies the vendor for a Hygiene Shield.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- [Leaflet](https://leafletjs.com/) and Leaflet MarkerCluster
- OpenStreetMap tiles
- Google Fonts
- Browser `localStorage`

No build tools or backend services are required.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/akankshadonthiboina2008-svg/ChaatMap.git
cd ChaatMap
```

### 2. Start a local server

Using Python:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

You can also open `index.html` directly, but a local server is recommended for consistent browser behavior.

## Project Structure

```text
ChaatMap/
├── index.html  # Application markup and external library imports
├── style.css   # Layout, components, animations, and responsive styles
├── script.js   # Vendor data, filters, maps, trails, reviews, and storage
└── README.md
```

## Data and Storage

The current project is a self-contained frontend prototype. Vendor and trail data are stored in `script.js`, and seeded sample reviews are generated at runtime.

Reviews, uploaded images, and open-status reports are saved in the browser with `localStorage` under the key `chaatmap_v1`. This data is local to the browser and is not sent to a server.

## Usage

1. Search for a dish or vendor, or filter the vendor list by area and specialty.
2. Switch between hygiene, price, and review sorting.
3. Select a vendor card or map marker to view its details.
4. Open the review form to submit a structured hygiene rating.
5. Browse Food Trails and select a trail to display its route on the map.
