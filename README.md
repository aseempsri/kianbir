# Kia-n-Bir — Premium K-Beauty Salon Website

A luxury salon website for **Kia-n-Bir**, featuring authentic Korean wellness, beauty, and cosmetic services.

## Features

- **Interactive Appointment Booking** — Guest booking with service, date, time, and contact details (no login required)
- **Premium Service Menu** — Categorized K-Beauty facials, wellness rituals, and cosmetic artistry
- **K-Beauty Product Showcase** — Sulwhasoo, Laneige, COSRX, and Hera product highlights
- **Stylist/Therapist Profiles** — Seoul-trained expert team with specialties and certifications
- **Testimonials & Before/After Gallery** — Client reviews with interactive comparison slider

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4 with custom K-Beauty glassmorphism theme

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Deployment (GitHub Pages)

Every push to `main` deploys automatically via [GitHub Actions](.github/workflows/deploy.yml).

**Live site:** https://kianbir.com (custom domain) · https://aseempsri.github.io/kianbir/

### One-time GitHub setup

1. Open **Settings → Pages** on the repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.

### Local Pages build

```bash
npm run build:pages
```

This sets the root `/` base path so images and assets load on the custom domain.
