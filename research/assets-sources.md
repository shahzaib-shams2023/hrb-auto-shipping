# Asset Sources

All photography used on the HRB Auto Shipping website is real stock photography downloaded locally into `assets/img/` and served from the site itself (no hotlinking, no external image requests at runtime). Each image was requested from the provider's image CDN with compression and a width cap (`auto=compress` on Pexels; `w=1200&q=80&auto=format&fit=crop` on Unsplash) to keep file sizes reasonable.

- **Pexels** images are used under the [Pexels License](https://www.pexels.com/license/) (free to use, attribution not required; credit is recorded here anyway).
- **Unsplash** image is used under the [Unsplash License](https://unsplash.com/license) (free to use, attribution not required; credit recorded here).
- Some photographs show real-world vessels or container liveries (for example car-carrier and container-line branding). They are illustrative stock images only; no affiliation, partnership or endorsement by those operators is implied.

## Downloaded photos

| Local file | Saved dimensions | Size | Source page | Photographer | Used on |
| --- | --- | --- | --- | --- | --- |
| `assets/img/hero-car-carrier.jpg` | 1920 × 1279 | 550 KB | [Pexels — "Green Cargo Boat Beside Dock"](https://www.pexels.com/photo/green-cargo-boat-beside-dock-2217513/) (ID 2217513) | Tom Fisk | Home page hero background (`index.html`); Contact page hero; Services page CTA background; default `og:image` on About, FAQ, Quote and Contact pages |
| `assets/img/port-dock.jpg` | 1200 × 800 | 148 KB | [Pexels — "Large cargo ship docked at pier Rostock"](https://www.pexels.com/photo/large-cargo-ship-docked-at-pier-rostock-27584446/) (ID 27584446) | Duc N. | Home page intro main image; Process page hero + `og:image`; About page CTA background |
| `assets/img/roro-deck.jpg` | 1200 × 800 | 150 KB | [Pexels — "Cars Parked in the Ship"](https://www.pexels.com/photo/cars-parked-in-the-ship-8266779/) (ID 8266779) | Erik Mclean | Home page intro sub-image and RO-RO service card; Services overview RO-RO row; RO-RO page "How RO-RO works" image; FAQ page hero; Contact page CTA background |
| `assets/img/container-ship.jpg` | 1400 × 840 | 127 KB | [Pexels — "Container Ship on the Ocean"](https://www.pexels.com/photo/container-ship-on-the-ocean-12047459/) (ID 12047459) | Fred dendoktoor | Home page container service card; Services overview container row; Container page hero + `og:image`; Process page CTA background |
| `assets/img/inland-truck.jpg` | 1200 × 1640 | 283 KB | [Unsplash — "Car carrier truck transporting vehicles on a road"](https://unsplash.com/photos/car-carrier-truck-transporting-vehicles-on-a-road-q36Yp9RpHa0) (photo ID `q36Yp9RpHa0`) | Cooper White ([@shot_by_cooper](https://unsplash.com/@shot_by_cooper)) | Home page Japan-side service card; Services overview Japan-side row; Japan-side & support page hero + `og:image`; FAQ page CTA background |
| `assets/img/container-terminal.jpg` | 1200 × 800 | 193 KB | [Pexels — "Aerial View of Shipping Containers at Port Terminal"](https://www.pexels.com/photo/aerial-view-of-shipping-containers-at-port-terminal-36652836/) (ID 36652836) | Rafael Rodrigues | Services overview page hero + `og:image`; Container shipping page CTA background |
| `assets/img/roro-vessel.jpg` | 1400 × 899 | 166 KB | [Pexels — "Large Ro-Ro Cargo Ship in Georgia Harbor"](https://www.pexels.com/photo/large-ro-ro-cargo-ship-in-georgia-harbor-38005749/) (ID 38005749) | Jim Patrick | RO-RO page hero + `og:image`; Home page CTA background |
| `assets/img/port-cranes.jpg` | 1200 × 800 | 169 KB | [Pexels — "Container Ship with Cranes at Industrial Port"](https://www.pexels.com/photo/container-ship-with-cranes-at-industrial-port-38941376/) (ID 38941376) | Janez Temlin | Container page "How container shipping works" image; Quote page hero; Destinations page CTA background |
| `assets/img/open-sea.jpg` | 1400 × 881 | 111 KB | [Pexels — "Majestic Cargo Ship on Sea"](https://www.pexels.com/photo/majestic-cargo-ship-on-sea-11326881/) (ID 11326881) | Fred dendoktoor | Destinations page hero + `og:image`; 404 page hero; RO-RO shipping page CTA background |
| `assets/img/vehicle-inspection.jpg` | 1200 × 800 | 157 KB | [Pexels — "A Man Checking the White Car"](https://www.pexels.com/photo/a-man-checking-the-white-car-4116169/) (ID 4116169) | Jose Ricardo Barraza Morachis | About page hero; Japan-side & support page CTA background |

**Total image weight:** ~2.05 MB across 10 files. The hero image is prioritized via `fetchpriority="high"`; all below-the-fold images use `loading="lazy"` and carry explicit `width`/`height` attributes to reserve layout space.

## Other local assets

| Local path | Source | Notes |
| --- | --- | --- |
| `assets/fonts/archivo-latin.woff2`, `archivo-latin-ext.woff2` | [Archivo](https://fonts.google.com/specimen/Archivo) via Google Fonts CSS API (v25) | Self-hosted variable font (latin + latin-ext subsets); declared in `css/fonts.css` |
| `assets/fonts/inter-latin.woff2`, `inter-latin-ext.woff2` | [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts CSS API (v21) | Self-hosted variable font (latin + latin-ext subsets); declared in `css/fonts.css` |
| `assets/vendor/aos.css`, `assets/vendor/aos.js` | [AOS 2.3.1](https://unpkg.com/aos@2.3.1/) (MIT) | Self-hosted scroll-reveal animation library |
| `assets/vendor/lucide.min.js` | [Lucide 0.460.0](https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js) (ISC) | Self-hosted icon set; icons rendered from `data-lucide` attributes |
| `assets/favicon.svg` | First-party | Simple "HRB" brand mark served as the browser favicon |

## Imagery usage notes

- The home-page hero uses the breezy aerial car-carrier photo with a left-to-right dark gradient so the headline stays legible at 1440 px and the image collapses cleanly on mobile.
- Service pages each lead with a different, method-relevant photograph (RoRo vessel for RO-RO, container ship for containers, car-carrier truck for inland/Japan-side work) so the three methods are visually distinct.
- All photographs were reviewed before use for relevance and framing; no photo is illustrative of a specific HRB office, vessel or shipment.
- Every CTA band uses a local free-source photograph as a full-bleed background behind a dark gradient overlay (stronger on stacked mobile/tablet layouts). Each of the ten CTA bands uses a different photo, chosen from images not already displayed on that page; the background is decorative (`alt=""`) and lazy-loaded.
- Every inner-page hero (11) uses a local free-source photo background (`page-hero__media`) behind the same dark gradient overlay. The 404, Contact, FAQ and Quote heroes, which previously used the flat `page-hero--plain` treatment, now follow the same photo-backed pattern.
- No stock video, illustrations, or AI-generated images are used.
