# PetCare Viet Nam Skeleton

Next.js skeleton generated from your execution assets:

- `execution/url-map-p1.csv`
- `execution/content-calendar-12-weeks.csv`
- `execution/homepage-copy.md`

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## What is wired

- Homepage: `/`
- Pillars: `/dinh-duong/`, `/suc-khoe/`, `/huan-luyen/`, `/phu-kien/`
- Dynamic P1 pages: `/:silo/:slug/` from `url-map-p1.csv`
- Review index: `/review/`
- Product index: `/san-pham/`

## Next

- Add full article bodies from `execution/content-calendar-12-weeks.csv`.
- Add SEO metadata per page (title, description, FAQ schema).
- Add comparison table component and affiliate CTA blocks.
