"""Compare the source files in data/ with the public copies in the Data folder on Google Drive.

It reads the folder's public listing, so it also shows that anyone can open it. It compares file
names only, not contents, and changes nothing.

    python3 ai-scripts/check_drive_sources.py
"""
import html
import re
import subprocess
import sys
from pathlib import Path

FOLDER = "1OHfr1esAZWI0ttugJ6hy3Cy3EGcFRRI4"
DATA = Path(__file__).resolve().parent.parent / "data"
SOURCES = {".pdf", ".xlsx"}


def list_folder(folder_id, path=""):
    page = subprocess.run(
        ["curl", "-sSfL", "--max-time", "60",
         f"https://drive.google.com/embeddedfolderview?id={folder_id}#list"],
        capture_output=True, text=True, check=True).stdout
    if "flip-entries" not in page:
        sys.exit(f"Couldn't read the listing for '{path or '/'}'. Google may have changed the page, "
                 "or the folder is no longer public.")
    for url, name in re.findall(r'<a href="([^"]+)".*?flip-entry-title">(.*?)</div>', page, re.S):
        name = html.unescape(name)
        folder = re.search(r"folders/([\w-]+)", url)
        if folder:
            yield from list_folder(folder[1], f"{path}{name}/")
        else:
            yield path + name


def is_source(name):
    return Path(name).suffix.lower() in SOURCES


drive = {name for name in list_folder(FOLDER) if is_source(name)}
local = {str(p.relative_to(DATA)) for p in DATA.rglob("*") if p.is_file() and is_source(p.name)}
print(f"{len(local)} source files in data/, {len(drive)} on Drive")
for title, names in (("To upload", local - drive), ("On Drive but not in data/", drive - local)):
    print(f"{title}: {len(names)}")
    for name in sorted(names):
        print(f"  {name}")
sys.exit(1 if local != drive else 0)
