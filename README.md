# Lume

A luxury minimal fashion shop, built as a frontend portfolio project.
It uses mock data only: there is no backend, no login and no checkout
(on purpose).

**Live demo:** https://lumeomid.netlify.app/

![Home, dark](docs/homeScreenDark.png)
![Collection, mobile, light](docs/collectionMobileLight.png)
![Collection, light](docs/collectionScreenLight.png)

## Design

The UI was designed with Google Stitch (prompts and art
direction by me, product images generated with AI tools). The React
implementation is mine.

## Features

- **Collection** with category, color, size and price filters and four
  sort options. Applied filters and sorting live in the URL, so a view can
  be shared and the browser back button works.
- **"Show more" loading** with infinite queries on Collection and
  New Arrivals.
- **Product page** with an image gallery, a size guide and similar products.
- **Bag and Saved items** stored in `localStorage`. The bag merges the same
  product with the same color and size. Out-of-stock and missing products
  are removed from the bag automatically; missing products are removed
  from Saved too.
- **Journal** with expandable articles and deep links (`/journal#j03`).
- **Forms** (newsletter, invitation request) with validation and accessible
  error messages.
- **Loading and error states** with a retry button on the data views.
- **404 page** for unknown URLs.
- Appearance follows the system light or dark setting.

## Tech stack

React 19, TypeScript (strict), Vite, Tailwind CSS 4, React Router,
TanStack Query, Zustand, Vitest, react-hot-toast.

## Architecture decisions

**Server state and client state are separate.**
Products and articles come from a fake API layer (`src/api`) that adds a
delay and, in development only, random failures. TanStack Query hooks
(`src/hooks`) handle caching, loading, errors and retry. The bag and saved
items are client state in Zustand stores (`src/store`). With a real backend,
only `src/api` would need to change.

**Stores keep ids, not product copies.**
The bag stores the product id, size, color and quantity. Product data is
fetched by id, so price and stock are never stale. Totals and counts are
derived, not stored, so they cannot get out of sync.

**The URL holds the applied filters and sorting.**
Filter drafts are local state; applying them writes to the URL with
`useSearchParams`. Values read from the URL are validated (for example
`isSize`, `parseSort`) instead of being cast with `as`.

**Query keys contain every input of the query function.**
Filters, sorting and page size are part of the key, so the cache never
returns data that was built for different inputs.

**Sorting and filtering happen before pagination.**
Each page is a slice of the full, correctly ordered list.

## Limits (on purpose)

- Mock data; nothing is saved on a server.
- No login or checkout. Related buttons show a demo message.
- No manual theme toggle yet; the theme follows the system setting.
- No multi-language support.

## Getting started

```bash
npm install
npm run dev     # development server
npm test        # unit tests (validation helpers)
npm run lint    # ESLint
npm run build   # type check and production build
```

## Project structure

```
src/
  api/          fake API functions
  hooks/        TanStack Query hooks
  store/        Zustand stores (bag, saved)
  Pages/        route components
  components/   UI components
  tools/        small pure helpers (some with tests)
  fakeData/     mock products and articles
```

## What I learned

- Became more familiar with Zustand specially `persist` and `partialize`.
- Handled filtering in URL better than previous projects.
