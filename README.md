# Sameer XP

An interactive developer portfolio you walk into. The page opens on a 3D bedroom at dusk; click the old CRT monitor and the camera pushes in until the screen fills the view, where a Windows XP-style desktop (built with three.js) holds my résumé, projects, games, and a guestbook.

Customized for **Sameer Kumar** (B.Tech CSE at SRM AP University — Full-Stack, AI/ML & RAG), built on top of the open-source [kayzee-xp](https://github.com/lefotugrapher/kayzee-xp) 3D room and desktop shell.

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
  - Live deployments that allow framing (Tomato AI Platform, CityExplorer, ORBIT Shopping, Lumoslogic AI Chat, Mini Internship System, Notebook Portfolio V1) open directly inside Explorer with **Open Live ↗** and **GitHub ↗** actions.
  - GitHub repositories and sites that restrict framing (IP-SAKTI Sahayak, FloodGuard, MeterSift, PackVision AI, Greedy Algorithm Visualizer, Real-Time Collaborative Editor, Sudoku Solver) open as clean project overview cards with screenshots, tech chips, and outbound links.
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
media/           screenshots and demo clips from the base room build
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

## Deploy

Designed for Vercel with `site/` as the root directory. Environment variables: `ADMIN_PASSWORD`, `SESSION_SECRET`, `BLOB_READ_WRITE_TOKEN`; optional `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`.

## Credits

- Based on [Kayzee XP](https://github.com/lefotugrapher/kayzee-xp) by Kshitiz Mittal (`lefotugrapher`), including the Blender room renders, push-in video, XP desktop engine, and mini-games.
- Portfolio data, résumé PDF, project metadata, and project screenshots are sourced from Sameer Kumar's resume and GitHub repositories ([`sameer727`](https://github.com/sameer727)).
- Note: The wall posters and desk prints baked into the existing 3D room renders (`site/room/projA.jpg` and `site/room/art/`) come from the base room scene and are labeled accordingly in the lightbox.
