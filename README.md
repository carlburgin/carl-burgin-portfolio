# Carl Madison Burgin — Portfolio Website

A zero-dependency, data-driven static portfolio website built around Carl Madison Burgin's visual identity (Swiss/Bauhaus editorial grid, 6-swatch palette bar, `#BF6B3F` terracotta section rules, and **Jost** geometric typography).

## Quick Start (Local Preview)

Requires only `python3` (pre-installed on macOS):

```bash
python3 scripts/serve.py
```

Then open **http://localhost:8000** in your browser.

## Project Structure

- `index.html` — Main shell, header lockup, theme toggle, and full-screen lightbox
- `css/` — Modular stylesheets (`tokens.css`, `base.css`, `components.css`, `print.css`)
- `js/` — Modular vanilla ES views (Home, Work Archive & Project Detail, Music, About & CV, Contact)
- `data/` — Editable JSON content files (`profile.json`, `projects.json`, `music.json`)
- `assets/` — Organized project images (`assets/projects/<slug>/`) and album artwork (`assets/music/`)
- `scripts/` — Local preview server (`serve.py`) and interactive new-project helper (`add_project.py`)

## Documentation

- **[STYLE_GUIDE.md](STYLE_GUIDE.md)** — Color tokens, typography scale, layout patterns, and media export specs
- **[MAINTENANCE.md](MAINTENANCE.md)** — Step-by-step instructions for swapping in high-res photos, adding projects, adding video loops, embedding Bandcamp/Spotify players, updating CV info, and connecting a custom domain
