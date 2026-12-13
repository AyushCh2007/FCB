# FanFCB

[Visit the live site](https://fanfcb.vercel.app/) · [Explore Camp Nou](https://fanfcb.vercel.app/#tour) · [Meet the squad](https://fanfcb.vercel.app/#team) · [Open the Fan Zone](https://fanfcb.vercel.app/#fans)

FanFCB is an independent FC Barcelona fan site. Walk from the players’ tunnel onto a floodlit pitch, browse the club’s honours, or build a starting XI to take away as a PNG.

## Explore the site

| Area | What you can do |
| --- | --- |
| Home | Move the pointer or drag to turn the 3D crest. Skip the opening sequence or replay it from the footer. |
| Camp Nou | Choose Matchday mode, then walk with WASD, the arrow keys or the on-screen controls. Drag to look around. The crowd grows louder as you approach the pitch. |
| Trophy room | Walk along the cases, choose a competition and rotate its trophy alongside the winning seasons. |
| Squad and matches | Filter players by position, switch between cards, list and stack, and check upcoming matches in your time zone. |
| Fan Zone | Drag players, change formation, customise a shirt and play five-question trivia rounds. Lineups, kit designs and best scores stay in your browser. |

The stadium and trophy models are artistic interpretations. The 3D views use WebGL 2. The opening sequence honours the browser’s reduced-motion setting.

## Quick start

Use Node.js 22 with npm. Run these commands from the repository root.

```sh
npm ci
npm test
npm run build
```

With Google Chrome installed, run `npm run test:browser` after building. It checks the local site at phone and desktop sizes, including landscape trophy inspection, player filters and the fallback for browsers without WebGL. Run `npm run test:browser -- https://fanfcb.vercel.app/` to check production.

For a static preview, serve the **site** directory with a local HTTP server. With Python 3 installed, run the following command and open [localhost on port 4173](http://127.0.0.1:4173/).

```sh
python -m http.server 4173 --bind 127.0.0.1 --directory site
```

The static preview uses the bundled squad and fixture snapshot. To run the serverless feed locally, start the Vercel development server from the project root and open the URL printed by the CLI.

```sh
npx vercel dev --cwd site
```

Vercel may prompt you to sign in or link a project. The application needs no API keys.

## Project structure

| Path | Purpose |
| --- | --- |
| `site/index.html`, `site/app.js` | Page structure, navigation, profile dialogs and match centre |
| `site/intro.js`, `site/fan-zone.js` | Opening animation, reload state and interactive fan tools |
| `site/api/feed.js` | Public read-only squad and fixture endpoint |
| `site/data.js`, `site/honours.json` | Dated fallback data and honours archive |
| `players.tsx`, `components/ui/`, `players.css` | React, TypeScript, Framer Motion and Tailwind player views |
| `emblem.js`, `tour.js`, `stadium-walk.js` | Three.js crest, camera and walking controls |
| `matchday.js`, `crowd-audio.js` | Spectators, floodlights and position-dependent sound |
| `gallery.js`, `trophy-geometry.js` | Museum cases and trophy geometry |
| `tests/feed.test.cjs` | Offline API tests with mocked upstream pages |
| `lib/stadium-floor.mjs`, `tests/stadium.test.mjs` | Stadium walking boundaries and tests for the tunnel and stairs |

Edit the root source files for the generated bundles. Run `npm run build:cards`, `npm run build:gallery` or `npm run build:crest` to rebuild one feature. Commit the resulting files under `site/` alongside the source changes so static previews stay up to date.

## Squad and fixture API

`GET /api/feed` returns JSON with `squad`, `games` and an ISO 8601 `updated` timestamp. Each game has a date and kickoff time in Unix milliseconds. A time of zero means the kickoff is still to be confirmed. The browser checks for updates on load and every 15 minutes while the page is open.

```sh
curl -i https://fanfcb.vercel.app/api/feed
```

| Status | Meaning |
| --- | --- |
| 200 | Read the feed with GET or check headers with HEAD. |
| 400 | The request included a query string or body. |
| 405 | Only GET and HEAD are supported. |
| 503 | Club data could not be refreshed. Clients should wait 30 seconds before retrying. |

The server requests two fixed club pages. It rejects redirects, limits each HTML response to 2 MiB and aborts the refresh after eight seconds. It validates club links, merges concurrent requests per function instance and caches successful responses for up to 15 minutes. A CDN may serve a stale result for one extra minute during revalidation. If the club changes its markup, check the parser and update the test fixtures. The browser retains the latest available data when a refresh fails.

## Deployment

Each push to `main` in [AyushCh2007/FCB](https://github.com/AyushCh2007/FCB) triggers a Vercel production build. Successful builds go live at [fanfcb.vercel.app](https://fanfcb.vercel.app/) automatically.

| Vercel setting | Value |
| --- | --- |
| Framework preset | Other |
| Root directory | `site` |
| Include source files outside the root directory | Enabled |
| Install command | `cd .. && npm ci` |
| Build command | `cd .. && npm run build` |
| Output directory | `.` |

The commands run from `site/` and move up one directory to use the repository's lockfile and build scripts. Vercel serves the generated files from `site/` and runs `site/api/feed.js` as a function.

Run `npm test` and `npm run build` before pushing. After a push to `main`, match the commit SHA in Vercel's **Deployments** tab to the GitHub commit. Once the production deployment is **Ready**, check the [homepage](https://fanfcb.vercel.app/) and [live feed](https://fanfcb.vercel.app/api/feed) for the squad, games and refresh timestamp.

## Keeping credentials out of Git

The root ignore rules exclude environment files, local Vercel metadata, keys, archives and workspace scratch files. For a new checkout, install [Gitleaks](https://github.com/gitleaks/gitleaks) and enable the included pre-push hook.

```sh
git config core.hooksPath .githooks
gitleaks git --redact .
```

The hook scans outgoing commit history and stops the push on a finding or a missing scanner. Check the staged file list before committing. Store any future server credentials in the hosting platform’s environment settings. Browser code and bundled data are public.

## Sources and credits

- FC Barcelona provides the [first-team roster](https://www.fcbarcelona.com/en/football/first-team/players), [schedule](https://www.fcbarcelona.com/en/football/first-team/schedule), [honours archive](https://www.fcbarcelona.com/en/football/first-team/honours) and [Messi archive photograph](https://www.fcbarcelona.com/en/card/2214377/leo-messi).
- Dan_AudioFile recorded the [football crowd](https://freesound.org/people/Dan_AudioFile/sounds/654084/). FanFCB loops and filters it under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- The repository includes the [Anton font licence](site/OFL.txt) and [Three.js licence](site/THREE-LICENSE.txt). Club marks and photographs belong to their respective rights holders.
