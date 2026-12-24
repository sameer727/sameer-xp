# Sameer XP

An interactive developer portfolio you walk into. The page opens on a 3D bedroom at dusk; click the old CRT monitor and the camera pushes in until the screen fills the view, where a Windows XP-style desktop (built with three.js) holds my résumé, projects, games, and a guestbook.

Portfolio of **Sameer Kumar** (B.Tech CSE at SRM AP University — Full-Stack, AI/ML & RAG), built on top of the open-source [kayzee-xp](https://github.com/lefotugrapher/kayzee-xp) 3D room and desktop shell.

![The room](media/snapshots/26-web-moody-lights-low.jpg)

## Watch

| Room tour | Games |
|---|---|
| ![Room tour](media/room-tour.gif) | ![Games](media/games.gif) |

Full-quality clips: [`media/video/room-tour.mp4`](media/video/room-tour.mp4) · [`media/video/games.mp4`](media/video/games.mp4) · rendered push-in: [`media/video/push-in.mp4`](media/video/push-in.mp4)

## Featured projects

| IP-SAKTI Sahayak | CityExplorer | FloodGuard |
|---|---|---|
| ![IP-SAKTI Sahayak](site/data/covers/ip-sakti-sahayak.webp) | ![CityExplorer](site/data/covers/cityexplorer.webp) | ![FloodGuard](site/data/covers/flood-prediction.webp) |
| Multi-agent RAG assistant for Ayurvedic IP compliance (SIH 26045, 815 tests) | MERN travel platform (32 cities, 43 landmarks, JWT, AI itinerary) | XGBoost flood risk predictor (97.14% accuracy, ~483 KB model) |

Also included inside **My Projects** / **Sameer Explorer**: Tomato AI Platform, ORBIT Shopping, MeterSift, Lumoslogic AI Chat, PackVision AI, Mini Internship System, Notebook Portfolio (V1), Greedy Algorithm Visualizer, Real-Time Collaborative Editor, and Sudoku Solver.

## What's inside

**The room**
- Film-quality Blender (Cycles) render projected onto a Draco room mesh, with a pre-rendered 48-frame push-in to the monitor.
- The live desktop runs directly over the CRT glass.
- Interactive props around the room (lamp switch, radio, floppy disks, lanyard, globe, and more) with a secrets counter.
- **In a hurry?** panel for recruiters: summary, PDF résumé download, email, GitHub, LinkedIn, and top projects without booting the desktop.
- Personal recruiter links (`/hi/<company>`): the sticky note on the monitor greets that company by name.

**The desktop**
- XP-style shell with boot, login, Start menu, taskbar, draggable windows, voxel icons over a grassy hill, and day / sunset / night modes.
- **My Resume** viewer with zoom, print, and PDF download ([`site/data/Sameer_Kumar_Resume.pdf`](site/data/Sameer_Kumar_Resume.pdf)).
- **My Projects** explorer + **Sameer Explorer** browser:
  - Live deployments that allow framing open directly inside Explorer with **Open Live ↗** and **GitHub ↗** actions.
  - GitHub repositories and sites that restrict framing open as clean project overview cards with screenshots, tech chips, and outbound links.
- **About Me**, **Contact Me**, **Notepad**, **Paint**, **Recycle Bin**, **Guestbook**, and **My Music**.
- Seven original mini-games: Mines, Solitaire, Pinball, Grass Snake, Inbox Zero, Reversi, and Headline Rush.
- Admin control panel at `/admin` for managing projects, recruiter links, guestbook approvals, and visit logs.

## Layout

```text
site/            the website (static ES modules + serverless API functions)
  index.html, main.js, world.js, shell.js, wm.js   XP desktop (three.js r187, no bundler)
  apps/          one module per window (about, resume, projects, browser, games, ...)
  data/          site.json, resume PDF, project covers
  room/          the 3D room page, renders, mesh, push-in video
  api/           serverless functions (site data, contact, Spotify, links, guestbook, visits, admin)
  admin/         admin panel
  dev/server.mjs local dev server
room/            Blender procedural room scripts
media/           snapshots of the room build and demo clips
docs/            design notes
```

## Run locally

```bash
cd site
node dev/server.mjs        # http://127.0.0.1:7500  (room at /room, admin at /admin)
```

No install step is needed for the front end. Useful URL flags:
- `/?desktop` — skip boot and login
- `/?open=resume` — open a window directly (`about`, `projects`, `contact`, `music`, `snake`, `typer`, etc.)
- `/?open=project:<id>` — open a specific project in Sameer Explorer

## Deploy on Vercel

Set the Vercel **Root Directory** to `site`. Environment variables: `ADMIN_PASSWORD`, `SESSION_SECRET`, `BLOB_READ_WRITE_TOKEN`; optional `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`.

## Room build in pictures

From first blockout to the finished room. All 38 stages are in [`media/snapshots`](media/snapshots).

| | | |
|---|---|---|
| ![Blockout](media/snapshots/01-blockout.jpg) Blockout | ![Real materials](media/snapshots/05-fixes-and-real-materials.jpg) Real materials | ![Golden hour](media/snapshots/13-moodier-final-look.jpg) Golden hour |
| ![Dusk, lights lowered](media/snapshots/25-moody-tuned.jpg) Dusk, lights lowered | ![Lamp off](media/snapshots/28-web-lamp-switched-off.jpg) Lamp off | ![Live site on the glass](media/snapshots/27-web-live-site-exact-fit.jpg) Live site on the glass |
| ![Fast lane](media/snapshots/29-web-fast-lane.jpg) Fast lane | ![New games](media/snapshots/36-site-four-new-games.jpg) New games | ![Projects](media/snapshots/38-site-ten-projects-with-previews.jpg) Projects |

## Credits

- Based on [Kayzee XP](https://github.com/lefotugrapher/kayzee-xp), including the Blender room renders, push-in video, XP desktop engine, and mini-games.
- Portfolio data, résumé PDF, project metadata, and project screenshots are sourced from Sameer Kumar's resume and GitHub repositories ([`sameer727`](https://github.com/sameer727)).
- Note: The wall posters and desk prints baked into the existing 3D room renders (`site/room/projA.jpg` and `site/room/art/`) come from the base room scene and are labeled accordingly in the lightbox.
