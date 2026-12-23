# Arceus — Login Demo

![Arceus login demo on desktop](shots/arceus-desktop.png)

A demo login page for the **Arceus app**. The sign-up form sits beside **Arceus**, an expressive avatar that watches the pointer, reacts while you type, and changes shape, colour, and expression when it reads a mood word in your text.

The page is a front-end demo only: submitting the form validates the fields in the browser and shows a success state. No account is created and no data leaves the browser.

## Live demo

**[https://aadiverse07.github.io/Arceus-Login-demo/](https://aadiverse07.github.io/Arceus-Login-demo/)**

Hosted with GitHub Pages from the `gh-pages` branch (production build of `main`).

## Preview

### Desktop

![Arceus login demo on desktop](shots/arceus-desktop.png)

### Avatar reacting to a typed word

Type `happy` into any field and Arceus turns into a warm, gold circle. The status pill under the avatar reads `Happy · circle`.

![Arceus reacting to the word happy](shots/arceus-mood-happy.png)

### Mobile

The layout stacks on small screens — avatar first, then the form — with no horizontal scrolling.

![Arceus login demo on mobile](shots/arceus-mobile.png)

## Features

- **Reactive avatar** — Arceus follows the mouse pointer with its gaze and changes expression as you type, focus fields, and submit.
- **Ten mood words** — typing a mood word changes the avatar's silhouette, colour, glow, and facial expression (table below). Matching is case-insensitive, and the last mood word typed wins.
- **Field-aware reactions** — name, email, and password fields each get their own avatar states (curious, thinking, approving, working, proud), and the avatar turns sleepy while the password is hidden.
- **Natural glow** — a soft coloured aura and drop shadow surround the avatar and shift with the active mood colour.
- **Hero background** — layered radial wash, perspective grid, orbit rings, and a field of ultra-fine drifting dust particles tinted to match the avatar. The particles replace any decorative star shapes and keep the stage feeling alive without clutter.
- **Responsive** — verified at 320px, 390px, 768px, 1024px, and 1440px widths.
- **Form details** — inline validation with error messages, password strength bars, and a show/hide password toggle.
- **Accessible** — labelled fields, focus-visible rings, `aria-live` status pill, a skip link, and full `prefers-reduced-motion` support.

## Mood words

Type any of these words into the name, email, or password field:

| Word       | Shape       | Colour      | Expression        |
| ---------- | ----------- | ----------- | ----------------- |
| `happy`    | Circle      | Warm gold   | Happy             |
| `sad`      | Raindrop    | Slate blue  | Sad, subdued      |
| `calm`     | Cloud       | Sage green  | Calm              |
| `excited`  | Prism       | Coral       | Excited           |
| `love`     | Heart       | Dusty pink  | Warm, happy       |
| `curious`  | Leaf        | Green       | Inspecting        |
| `angry`    | Spikes      | Muted red   | Angry, squinted   |
| `scared`   | Snowflake   | Icy blue    | Surprised, scared |
| `dreamy`   | Star        | Dreamy blue | Sleepy, drowsy    |
| `playful`  | Thunderbolt | Teal        | Playful, happy    |

## How the reactions work

- While typing, Arceus listens; `!` makes it excited and `?` makes it curious.
- A valid email address gets an approving nod; a password of 8+ characters reads as proud.
- Hiding the password puts Arceus to sleep; revealing it wakes it back up.
- A successful submit triggers a celebrate bounce.

## Tech stack

- React 19 + TypeScript
- Vite 8
- Avatar renderer: `@bible-strong/avatar-react` (declared in `package.json`)

## Project structure

```
.
├── index.html              # Page entry, title, meta
├── package.json            # Scripts and dependencies
├── vite.config.ts          # Vite + React setup
├── tsconfig.json           # TypeScript config
├── shots/                  # Screenshots used in this README
└── src/
    ├── App.tsx             # Page layout, form, avatar wiring, dust field
    ├── avatarMoods.ts      # The ten mood words, shapes, colours, expressions
    ├── arceus.avatar.json  # Default Arceus avatar definition
    ├── index.css           # All styling: layout, glow, dust, responsive rules
    ├── main.tsx            # React root
    └── vite-env.d.ts       # Vite client types
```

## Getting started

Prerequisites: Node.js 18+ and pnpm.

```bash
pnpm install
pnpm run dev
```

Open http://localhost:5173 in your browser.

## Scripts

| Command              | What it does                       |
| -------------------- | ---------------------------------- |
| `pnpm run dev`       | Start the dev server on port 5173  |
| `pnpm run build`     | Type-check and build for production |
| `pnpm run preview`   | Serve the production build locally |
| `pnpm run typecheck` | Run the TypeScript checker only    |

## Form rules

- Full name: at least 2 characters
- Email address: must look like `you@company.com`
- Password: at least 8 characters (strength bars reward uppercase, digits, and symbols)

## Notes

- This is a demonstration login page for the Arceus app. Details stay in the browser; nothing is sent anywhere and no account is created.
- Try the mood words listed above — or just move your pointer around and watch Arceus follow it.
