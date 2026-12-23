"""Collect the licences of the dashboard's open-source libraries into one text file.

    .venv/bin/python scripts/export_licences.py

Reads   web/dashboard/package-lock.json                       which packages, and their versions
        web/dashboard/node_modules/                           each package's own licence files
Writes  web/dashboard/public/third-party-licences.txt         the build copies it beside the dashboard

It takes every package that isn't development-only or optional. Licence texts are copied, never
written here: a package without a licence file is printed, and listed with the licence that its
package.json names. Run it again, before building, whenever package-lock.json changes. It stops if
node_modules doesn't match the lock file (run npm ci in web/dashboard/ first).
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APP = ROOT / "web" / "dashboard"
OUT = APP / "public" / "third-party-licences.txt"
LICENCE_FILE = re.compile(r"licen[cs]e|copying|copyright|notice", re.I)
RULE = "=" * 80

lock = json.loads((APP / "package-lock.json").read_text(encoding="utf-8"))["packages"]
packages = []
for path, entry in lock.items():
    if not path or entry.get("dev") or entry.get("optional") or entry.get("devOptional"):
        continue
    folder = APP / path
    if not (folder / "package.json").is_file():
        raise SystemExit(f"{path} isn't installed: run npm ci in web/dashboard/")
    package = json.loads((folder / "package.json").read_text(encoding="utf-8"))
    if package["version"] != entry["version"]:
        raise SystemExit(f"{path} is {package['version']}, but the lock file has {entry['version']}: run npm ci")
    files = sorted(f for f in folder.iterdir() if f.is_file() and LICENCE_FILE.search(f.name))
    packages.append((package["name"], package["version"], package.get("license") or "not stated", files))
packages.sort(key=lambda p: (p[0], p[1]))
missing = [p for p in packages if not p[3]]

parts = [f"""Licences of the open-source libraries used by the Budgetpedia Toronto dashboard

The dashboard is built with the {len(packages)} packages listed here. Some of them don't end up in the
file that your browser loads. Each package's name, version and licence is followed by the text of its
own licence file.
"""]
if missing:
    parts.append("These packages came without a licence file, so only the licence they name is given:\n"
                 + "".join(f"- {n} {v}: {lic}\n" for n, v, lic, _ in missing))
for name, version, licence, files in packages:
    texts = [f.read_text(encoding="utf-8-sig").replace("\r\n", "\n").strip("\n") for f in files]
    body = "\n\n".join(texts) if texts else "(This package came without a licence file.)"
    parts.append(f"{RULE}\n{name} {version}\nLicence: {licence}\n{RULE}\n\n{body}\n")
OUT.write_text("\n".join(parts), encoding="utf-8")

print(f"{len(packages)} packages, {sum(len(p[3]) for p in packages)} licence files -> {OUT.relative_to(ROOT)}")
for name, version, licence, _ in missing:
    print(f"No licence file: {name} {version} ({licence})")
