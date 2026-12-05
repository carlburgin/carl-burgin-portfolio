#!/usr/bin/env python3
"""
Interactive helper to add a new project to data/projects.json
and create its matching image directory under assets/projects/<slug>/.

Usage:
    python3 scripts/add_project.py
"""

import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECTS_JSON = os.path.join(ROOT, "data", "projects.json")


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s or "new-project"


def main():
    with open(PROJECTS_JSON, "r", encoding="utf-8") as f:
        data = json.load(f)

    categories = data["categories"]
    print("\n=== Add New Portfolio Project ===\n")
    title = input("Project Title (e.g. Modular Brass Synth): ").strip()
    if not title:
        print("Aborted: title is required.")
        return

    slug = slugify(title)
    if any(p["slug"] == slug for p in data["projects"]):
        print(f"A project with slug '{slug}' already exists.")
        return

    print("\nChoose a discipline category:")
    for idx, cat in enumerate(categories, 1):
        print(f"  {idx}. {cat['shortTitle']} ({cat['id']})")
    cat_choice = input("Number [1]: ").strip() or "1"
    try:
        category = categories[int(cat_choice) - 1]["id"]
    except (ValueError, IndexError):
        category = categories[0]["id"]

    credit = input("Credit / Studio [CARL BURGIN]: ").strip() or "CARL BURGIN"
    subtitle = input("Short Subtitle (medium/materials): ").strip()
    role = input("Your Role (e.g. design & fabrication): ").strip() or "design & fabrication"
    summary = input("1-Sentence Summary: ").strip()
    tags_raw = input("Comma-separated Tags (e.g. PCB Design, CNC, MIDI): ").strip()
    tags = [t.strip() for t in tags_raw.split(",") if t.strip()]
    featured = input("Feature on Home page? (y/N): ").strip().lower() == "y"
    dark_bg = input("Use dark gallery backdrop behind photos? (y/N): ").strip().lower() == "y"

    asset_dir = os.path.join(ROOT, "assets", "projects", slug)
    os.makedirs(asset_dir, exist_ok=True)

    new_project = {
        "slug": slug,
        "title": title,
        "credit": credit.upper(),
        "category": category,
        "subcategory": subtitle or "Selected Work",
        "subtitle": subtitle,
        "role": role,
        "tags": tags,
        "featured": featured,
        "darkBackdrop": dark_bg,
        "summary": summary,
        "description": summary,
        "specs": [],
        "media": [
            {
                "type": "image",
                "src": f"assets/projects/{slug}/01-hero.jpg",
                "caption": title,
            }
        ],
        "videoDemo": None,
    }

    data["projects"].insert(0, new_project)
    with open(PROJECTS_JSON, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")

    print(f"\nAdded '{title}' to data/projects.json!")
    print(f"Created image folder: assets/projects/{slug}/")
    print(f"Next step: Drop your hero photo as '01-hero.jpg' inside assets/projects/{slug}/")
    print(f"View at: http://localhost:8000/#/work/{slug}\n")


if __name__ == "__main__":
    main()
