# SwipeScout 🎮

A game-discovery mobile app built with Expo + React Native. Swipe through games Tinder-style —
right to like (อยากเล่น), left to skip, up to mark played (เล่นแล้ว) — powered by the
[IGDB](https://www.igdb.com/) API. **Guest-first**: browse and swipe with no account; sign in only
to save your library and see your taste stats.

## Screenshots

All captured on the iOS Simulator. Grouped by area.

### Core tabs

| ![](screenshots/01-swipe.png) | ![](screenshots/02-discover.png) | ![](screenshots/03-play.png) |
| :--: | :--: | :--: |
| **Swipe** — Tinder-style game deck | **Discover** — bento feed (Game of the Day, popular, most-anticipated, reviews) | **Play** — mini-games hub |

| ![](screenshots/04-library-want.png) | ![](screenshots/19-library-played.png) | ![](screenshots/05-profile.png) |
| :--: | :--: | :--: |
| **Library** — Want to play | **Library** — Played | **Profile** — taste chart + Game DNA |

### Swiping & first-run tutorial

| ![](screenshots/18-swipe-like.png) | ![](screenshots/18b-swipe-played.png) | ![](screenshots/18c-swipe-nope.png) | ![](screenshots/17-swipe-filters.png) |
| :--: | :--: | :--: | :--: |
| **Swipe right → LIKE** | **Swipe up → PLAYED** | **Swipe left → NOPE** | **Filters** — source tabs + genre chips |

| ![](screenshots/29-tutorial-deck.png) | ![](screenshots/30-tutorial-buttons.png) | ![](screenshots/31-tutorial-tabs.png) |
| :--: | :--: | :--: |
| **Tutorial 1/3** — deck highlighted (spotlight coach-mark) | **Tutorial 2/3** — action buttons highlighted | **Tutorial 3/3** — tab bar highlighted |

### Mini-games (Play)

| ![](screenshots/06-play-guess.png) | ![](screenshots/06b-guess-answered.png) | ![](screenshots/07-play-vs.png) |
| :--: | :--: | :--: |
| **Guess the Game** — name it from a screenshot | **Guess the Game** — answer feedback (correct/wrong) | **Head to Head** — pick your favourite of two |

### Game detail & explore

| ![](screenshots/08-detail.png) | ![](screenshots/08b-detail-info.png) | ![](screenshots/09-image-viewer.png) | ![](screenshots/10-browse.png) |
| :--: | :--: | :--: | :--: |
| **Detail** — screenshot hero + trailer | **Detail** — dev/genre/platform, store links, similar games | **Fullscreen viewer** — swipeable, double-tap zoom | **Browse** — games by studio / genre / platform |

### Search

| ![](screenshots/16-discover-search.png) | ![](screenshots/16b-search-results.png) |
| :--: | :--: |
| **Search** — live typing | **Search** — results grid |

### Community & liked-games privacy

| ![](screenshots/11-community.png) | ![](screenshots/11b-player-profile.png) |
| :--: | :--: |
| **Community** — browse / search players | **Public profile** — a player's taste |

| ![](screenshots/26-public-liked-games.png) | ![](screenshots/27-settings-liked-toggle.png) | ![](screenshots/28-public-liked-hidden.png) |
| :--: | :--: | :--: |
| **Public profile** — liked games shown | **Setting** — "Show liked games on profile" toggle | **Public profile** — liked games hidden (privacy off) |

### Settings

| ![](screenshots/12-settings.png) | ![](screenshots/13-preferences.png) | ![](screenshots/14-account.png) | ![](screenshots/14b-avatar-picker.png) | ![](screenshots/15-about.png) |
| :--: | :--: | :--: | :--: | :--: |
| **Settings** — grouped | **Preferences** — theme · language · genres | **Account** — name / email / password | **Avatar** — preset or upload | **About** — IGDB attribution |

### Auth & guest

| ![](screenshots/21-login.png) | ![](screenshots/22-signup.png) | ![](screenshots/23-signin-popup.png) |
| :--: | :--: | :--: |
| **Login** — email/password or guest | **Sign up** | **Sign-in prompt** — shown when a guest tries to save |

| ![](screenshots/24-guest-profile.png) | ![](screenshots/25-guest-library.png) | ![](screenshots/20-signout-confirm.png) |
| :--: | :--: | :--: |
| **Guest** — profile | **Guest** — library (sign-in CTA) | **Sign out** — confirm popup |

### Resilience

| ![](screenshots/32-no-api-key.png) |
| :--: |
| **No API key** — a fresh clone with no `.env` shows a friendly setup card instead of crashing |

## Features

- **Swipe deck** — like / skip / played, undo, surprise-me, confetti on like
- **Sources & filters** — ยอดนิยม / ใหม่ / คะแนนสูง / ตามที่ชอบ, filter by IGDB genre
- **Game detail** — screenshots hero, summary, YouTube trailer, studios, ratings, store/official
  website links, and similar games
- **Library** — อยากเล่น / เล่นแล้ว lists, sort, move & remove
- **Profile** — taste chart by genre, Game DNA (favorite decade + achievement badges), avg rating
- **Guest-first auth** — full browsing without login; login prompt only when saving

## Tech

- Expo (SDK 54) · Expo Router · React Native · TypeScript
- IGDB API (`https://api.igdb.com/v4`) — apicalypse POST queries, Twitch-issued auth
- Firebase Auth + Firestore (optional — only needed to persist a signed-in user's library)
- Reanimated + Gesture Handler (swipe deck), expo-image, react-native-youtube-iframe (trailers)

## Setup

```bash
npm install
cp .env.example .env       # then fill in the values below
npx expo start
```

### Environment variables (`.env`)

| Variable | Required | Notes |
| --- | --- | --- |
| `EXPO_PUBLIC_IGDB_CLIENT_ID` | ✅ | Your Twitch application Client ID |
| `EXPO_PUBLIC_IGDB_TOKEN` | ✅ | App access token minted from your Twitch client credentials |
| `EXPO_PUBLIC_FIREBASE_*` | optional | Only for saving a signed-in user's library (guests work without it) |

IGDB is powered by Twitch: create a Twitch application to get a **Client ID** + **Client Secret**,
then mint an **App Access Token** (OAuth client-credentials flow) and put it in
`EXPO_PUBLIC_IGDB_TOKEN`. Every request sends both as `Client-ID` and `Authorization: Bearer`
headers.

> **No key? No problem.** On a fresh clone with no `.env`, the app does **not** crash or show a
> raw error — every data screen falls back to a friendly "Connect the IGDB API" card with setup
> steps, and the rest of the app (Play, Library, Community, Settings) keeps working.
> See `screenshots/32-no-api-key.png`.

## API — IGDB

- **What:** [IGDB](https://www.igdb.com/) — a large video-game database (powered by Twitch).
- **Base URL:** `https://api.igdb.com/v4`
- **Docs:** https://api-docs.igdb.com
- **Auth:** every request is a `POST` with an [apicalypse](https://api-docs.igdb.com/#apicalypse-1)
  text body and two headers: `Client-ID` and `Authorization: Bearer <token>`.

### Where to get the credentials

1. Register an application at the [Twitch Developer Console](https://dev.twitch.tv/console/apps)
   → you get a **Client ID** and can generate a **Client Secret**.
2. Mint an **App Access Token** (OAuth2 client-credentials):

   ```bash
   curl -X POST "https://id.twitch.tv/oauth2/token" \
     -d "client_id=YOUR_CLIENT_ID" \
     -d "client_secret=YOUR_CLIENT_SECRET" \
     -d "grant_type=client_credentials"
   # → { "access_token": "abcd1234...", "expires_in": 5184000, "token_type": "bearer" }
   ```
3. Put the Client ID + `access_token` into `.env` (see the table above). The token lasts ~60 days.

### Example request

```bash
curl -X POST "https://api.igdb.com/v4/games" \
  -H "Client-ID: YOUR_CLIENT_ID" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Accept: application/json" \
  -d 'fields name, cover.url, rating, first_release_date, genres.name, platforms.name;
      where cover != null & rating_count > 60;
      sort rating desc; limit 3;'
```

### Example response

```json
[
  {
    "id": 1020,
    "name": "Grand Theft Auto V",
    "cover": { "id": 89386, "url": "//images.igdb.com/igdb/image/upload/t_thumb/co1r7f.jpg" },
    "rating": 92.7,
    "first_release_date": 1379635200,
    "genres": [{ "id": 5, "name": "Shooter" }, { "id": 31, "name": "Adventure" }],
    "platforms": [{ "id": 6, "name": "PC (Microsoft Windows)" }, { "id": 48, "name": "PlayStation 4" }]
  }
]
```

Notes used by the app: image URLs come back as `//images.igdb.com/.../t_thumb/<hash>.jpg` —
swap `t_thumb` for a size like `t_cover_big` / `t_720p` and prefix `https:`
(`igdbImage()` in `src/api/igdb.ts`). `first_release_date` is a Unix timestamp. Every query the
app sends lives in `src/api/endpoints.ts`.

## Attribution

This product uses the IGDB API. Game data, cover art, and ratings are provided by
[IGDB.com](https://www.igdb.com/) (powered by Twitch).
