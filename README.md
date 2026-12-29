# Business Plan

A running snapshot of a start-up's business: six canvases (Model, Desirability, Viability,
Feasibility, Offer, Plan), auto-saved to a JSON file behind a single password.

## Setup

```sh
npm install
cp .env.example .env   # then set NUXT_SITE_PASSWORD and NUXT_SESSION_SECRET
npm run dev
```

## Production

```sh
npm run build
npm start              # reads .env; set HOST and PORT to change the address
```

- Serve it over **HTTPS**. The session cookie is `Secure`, so signing in over plain HTTP fails
  anywhere but `localhost`.
- Run **one instance**. Write locking and the failed-login counter live in memory.
- Behind a reverse proxy all visitors share one failed-login counter.
- Back up the data directory (`NUXT_DATA_DIRECTORY`, default `data/`). It holds the only copy.
- Changing `NUXT_SESSION_SECRET` signs everyone out. Changing only the password does not.

## Configuration

Changes to `config/` take effect after a rebuild.

| File                    | Contents                                                |
| ----------------------- | ------------------------------------------------------- |
| `config/canvases.json`  | Canvases and boxes. A box's number is its list position |
| `config/box-links.json` | Linked boxes                                            |
| `config/app.json`       | Auto-save timing, limits, session length                |

Renaming or removing a box `id` discards what was saved in it.

### Linking boxes

Each entry names two boxes as `canvasId.boxId` and reads "when this box changes, check that one":

```json
[
  { "when": "model.customers", "check": "model.channels" },
  { "when": "model.channels", "check": "offer.customer" }
]
```

Links are one-way and not chained. For a two-way relationship, add a second entry with the
boxes swapped.

The `check` box shows "Check this box" when the `when` box changed since the `check` box was last
edited or dismissed. A newly added link alerts right away if the `when` box already has content.
Blank boxes never show the alert.

An `offer.*` reference covers that box on every offer. The exception is a link between two
`offer.*` boxes, which stays within the same offer.

## Structure

| Folder            | Responsibility                                       |
| ----------------- | ---------------------------------------------------- |
| `shared/domain`   | Business rules: links, offers, export                |
| `shared/schemas`  | Validation of stored and submitted data              |
| `app/components`  | Interface                                            |
| `app/composables` | Client state and auto-saving                         |
| `server`          | Password gate, API and atomic JSON storage           |

## Checks

```sh
npm test
npm run typecheck
npm run lint
```
