"""Build a public-only Cloudflare copy; never deploy the repository root."""
import argparse
import hashlib
import json
import shutil
from pathlib import Path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OLD_BASE = "https://andesnice.github.io/temple-digital"
OLD_FEED = "https://zero-n8n.duckdns.org/webhook/personal-site-projects-v1"


def build(site_url):
    url = urlsplit(site_url)
    if url.scheme != "https" or not url.netloc or url.path not in ("", "/") or url.query or url.fragment or url.username:
        raise ValueError("site-url must be an HTTPS origin")
    base = site_url.rstrip("/")
    names = (HERE / "public-files.txt").read_text().splitlines()
    if len(names) != len(set(names)):
        raise ValueError("Duplicate public file")
    prepared = {}
    for name in names:
        path = Path(name)
        source = ROOT / path
        if path.is_absolute() or ".." in path.parts or source.is_symlink() or not source.is_file():
            raise ValueError("Unsafe or missing public file: " + name)
        if not source.resolve().is_relative_to(ROOT):
            raise ValueError("File escapes source tree")
        data = source.read_bytes()
        if path.suffix in (".html", ".xml"):
            data = data.decode().replace(OLD_BASE, base).encode()
        if name == "assets/public-projects.js":
            text = data.decode()
            if text.count(OLD_FEED) != 1:
                raise ValueError("Public feed source changed; review before building")
            data = text.replace(OLD_FEED, "/api/public-projects").encode()
        prepared[name] = data
    prepared["robots.txt"] = f"User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n".encode()
    dest = HERE / "dist"
    if dest.exists():
        if dest.is_symlink():
            raise ValueError("Output directory must not be a symlink")
        shutil.rmtree(dest)
    for name, data in prepared.items():
        target = dest / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
    return {name: hashlib.sha256(data).hexdigest() for name, data in sorted(prepared.items())}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site-url", required=True)
    args = parser.parse_args()
    print(json.dumps({"site_url": args.site_url, "files": build(args.site_url)}, indent=2))
