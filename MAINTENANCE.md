# Maintenance & Editing Guide — Carl Madison Burgin Portfolio

This site is built as a **zero-dependency, data-driven static website**. There are no frameworks, databases, or build tools to break or maintain. All content lives in three readable JSON files (`data/`), and all media lives in `assets/`.

---

## 1. Running the Site Locally

Open Terminal, navigate to your portfolio folder, and run:

```bash
cd /Users/trackstacker/Desktop/CARLS_PORTFOLIO
python3 scripts/serve.py
```

Then open **http://localhost:8000** in your browser.
- Press `Ctrl + C` in Terminal to stop the server.
- To use a different port: `python3 scripts/serve.py 8080`.
- **Important**: Always preview via `serve.py` rather than double-clicking `index.html`, because browsers block `fetch('data/*.json')` over raw `file://` URLs.

---

## 2. Folder Map

```text
CARLS_PORTFOLIO/
├── index.html               # Site shell, header lockup, fonts, lightbox markup
├── css/
│   ├── tokens.css           # Brand colors, light/dark themes, typography variables
│   ├── base.css             # Header, 6-color bar, navigation, footer
│   ├── components.css       # Cards, grids, filters, music, CV, lightbox
│   └── print.css            # Clean print / Save-as-PDF CV styling
├── js/                      # Modular view renderers & router
├── data/
│   ├── profile.json         # Bio, skills, work experience, education, links, contact
│   ├── projects.json        # All portfolio projects & categories
│   └── music.json           # Discography, streaming embeds, live performance list
├── assets/
│   ├── projects/<slug>/     # Photos & optional video demos for each project
│   └── music/               # Square album cover artwork
├── scripts/
│   ├── serve.py             # Local preview web server (no caching)
│   └── add_project.py       # Interactive helper to scaffold a new project
├── STYLE_GUIDE.md           # Visual design tokens & standards
└── MAINTENANCE.md           # This file
```

---

## 3. Swapping in High-Resolution Photos

The current images in `assets/projects/` and `assets/music/` were extracted directly from the PDF so the site works right away. To upgrade any image to full resolution:

1. Open the matching folder in `assets/projects/<project-slug>/` (or `assets/music/`).
2. Replace the `.jpg` file using the **exact same filename** (e.g., replace `assets/projects/honey-badger/01-front-hero.jpg`).
3. Refresh the browser — the high-resolution image appears immediately!

Want to **add extra photos** to an existing project?
1. Drop the new image into `assets/projects/<project-slug>/` (e.g., `04-studio-session.jpg`).
2. Open `data/projects.json`, find that project's `"media"` array, and add:
   ```json
   {
     "type": "image",
     "src": "assets/projects/honey-badger/04-studio-session.jpg",
     "caption": "Bench testing relay boards during assembly"
   }
   ```

---

## 4. Adding a New Project

### Easiest Way — Interactive Helper Script
Run the built-in helper from Terminal:
```bash
python3 scripts/add_project.py
```
It will ask for the project title, category, credit, summary, and tags, automatically create `assets/projects/<slug>/`, and append the new project to `data/projects.json`. Then drop your photos into that new folder!

### Manual Way
Open `data/projects.json` and copy any existing object inside `"projects": [ ... ]`. Key fields:
- `"slug"`: URL-safe unique ID (e.g. `"new-synth-project"` -> accessible at `#/work/new-synth-project`).
- `"category"`: Must match one of the category IDs at the top of `projects.json`:
  - `"electronic-mechatronic"`
  - `"light-motion"`
  - `"instruments-cymbals"`
  - `"product-design"`
  - `"mechanical-engineering"`
- `"featured"`: Set `true` to display on the Home page's *Selected Works* grid.
- `"darkBackdrop"`: Set `true` for dark-room light/laser/LED photography.
- `"specs"`: Array of bullet strings displayed in the project detail sidebar.

---

## 5. Adding Video Demos (Local Loops or YouTube/Vimeo)

Every project in `data/projects.json` has a `"videoDemo"` field (currently `null`).

### Option A: Local Short Looping Video (MP4 / WebM)
1. Place your video file in the project folder, e.g., `assets/projects/rgb-laser-refractor/demo.mp4`.
2. Set `"videoDemo"` in `data/projects.json`:
   ```json
   "videoDemo": {
     "type": "file",
     "src": "assets/projects/rgb-laser-refractor/demo.mp4",
     "loop": true
   }
   ```
   *(Set `"loop": false` for videos with sound that should wait for the user to press Play.)*

### Option B: YouTube or Vimeo Embed
```json
"videoDemo": {
  "type": "embed",
  "src": "https://www.youtube.com/embed/YOUR_VIDEO_ID"
}
```
*(For Vimeo, use `https://player.vimeo.com/video/YOUR_VIDEO_ID`.)*

---

## 6. Embedding Bandcamp & Spotify Players on the Music Page

Open `data/music.json`:

### For Any Individual Release
Find the release object and populate its `"embed"` field:

- **Bandcamp** (click *Share / Embed* on Bandcamp and copy the `src="..."` URL from the iframe):
  ```json
  "embed": {
    "type": "bandcamp",
    "src": "https://bandcamp.com/EmbeddedPlayer/album=YOUR_ALBUM_ID/size=small/bgcol=ffffff/linkcol=d46c42/transparent=true/"
  }
  ```
- **Spotify** (click *Share -> Embed album/track* and copy the `src="..."` URL):
  ```json
  "embed": {
    "type": "spotify",
    "src": "https://open.spotify.com/embed/album/YOUR_SPOTIFY_ID"
  }
  ```

### For the Top "Listen & Streaming" Cards
Paste an embed URL into `"iframeSrc"` inside `"featuredEmbeds"` in `data/music.json`, and the card automatically upgrades from a link into an inline player.

---

## 7. Updating Bio, Skills, CV & Optional Downloadable PDF

All CV content lives in `data/profile.json`:
- **Bio**: Edit the paragraphs in `"bio"`.
- **Skills**: Add or reorder items inside `"skills"` (4 columns: Audio, Visual, Physical, Software).
- **Work Experience & Education**: Add new entries at the top of `"experience"` or `"education"`.
- **Privacy**: By default, your street address, phone number, and references' personal emails are omitted from the public website. Clicking **Print / Save CV as PDF** on the About & CV page produces a clean, privacy-safe PDF using `css/print.css`.
- **Optional Dedicated PDF Download**: If you later export a sanitized PDF resume (without home address/phone), save it to `assets/docs/Carl-Madison-Burgin-CV.pdf` and set `"resumePdfPath": "assets/docs/Carl-Madison-Burgin-CV.pdf"` in `data/profile.json`. A **Download PDF** button will appear automatically.

---

## 8. Publishing & Connecting Your Custom Domain

When you are happy with the design and ready to go live, this site deploys in minutes for **$0/month** on any static host:

### Recommended Hosts (Free Custom Domain + Automatic HTTPS)
1. **Cloudflare Pages** (Recommended — fastest global CDN, unlimited bandwidth)
2. **Netlify** (Supports drag-and-drop folder deploy or Git auto-deploy)
3. **GitHub Pages** (Simple if keeping the repo on GitHub)

### General Deployment Steps (Zero Build Command Needed!)
1. Push this folder to a private or public GitHub repository (make sure `CONTEXT/` is added to `.gitignore` if you don't want the original raw PDF with private contact details stored publicly).
2. Connect the repository in **Cloudflare Pages** or **Netlify**:
   - **Build command**: *(leave blank)*
   - **Publish / Output directory**: `/` (or `.`)
3. In your host's dashboard, click **Custom Domains -> Add Domain** and enter your domain name.
4. Update your DNS records at your domain registrar (typically a `CNAME` or `A` record provided by Cloudflare/Netlify). SSL/HTTPS activates automatically within minutes.

---

## 9. Quick Troubleshooting

- **JSON syntax error / blank page**: If an edit breaks the page, check your JSON syntax with:
  ```bash
  python3 -m json.tool data/projects.json > /dev/null && echo "Valid JSON!"
  ```
- **Changes not showing in browser**: Hard-refresh with `Cmd + Shift + R`.
