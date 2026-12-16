"""Verifica la compilación estática desde frontend, con Python 3 y sin dependencias."""
import json
import os
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote


def read(path):
    return Path(path).read_text(encoding="utf-8")


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = []
        self.text = read(path)
        self.feed(self.text)
        self.ids = [attrs["id"] for _, attrs in self.tags if "id" in attrs]
        self.metadata = {attrs.get("name") or attrs.get("property"): attrs.get("content")
                         for tag, attrs in self.tags if tag == "meta"}
        self.schemas = [json.loads(data) for data in re.findall(
            r'<script type="application/ld\+json">(.*?)</script>', self.text, re.S)]

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def elements(self, name):
        return [attrs for tag, attrs in self.tags if tag == name]


if sys.argv[1:] not in (["github"], ["production"]):
    sys.exit("Uso: python scripts/check-build.py production | github")

root = Path("dist")
github = sys.argv[1] == "github"
company = json.loads(read("src/data/itele.json"))
pictures = json.loads(read("src/data/deficiencias.json"))
questions = json.loads(read("src/data/faq.json"))
site = "https://sabel96.github.io" if github else (os.getenv("SITE_URL") or company["dominio"]).rstrip("/")
base = "/itele/" if github else "/"
pages = {path: Page(path) for path in root.rglob("*.html")}
public = ["", "iee-leon/", "guias/", "precio-ite-leon/", "ite-leon-obligatoria/", "ite-desfavorable/", "contacto/"]
legal = ["aviso-legal/", "privacidad/", "cookies/"]
expected = {root / path / "index.html" for path in public + legal} | {root / "404.html"}
assert set(pages) == expected, set(pages) ^ expected
titles, descriptions = set(), set()
for path, page in pages.items():
    relative = path.relative_to(root).as_posix().replace("index.html", "")
    canonical = site + base + relative
    assert len(page.ids) == len(set(page.ids)), path
    assert len(page.elements("h1")) == 1, path
    assert [a["href"] for a in page.elements("link") if a.get("rel") == "canonical"] == [canonical], path
    titles_here = re.findall(r"<title>(.*?)</title>", page.text, re.S)
    assert len(titles_here) == 1 and titles_here[0].strip(), path
    titles.add(titles_here[0])
    meta = page.metadata
    assert meta["description"] and meta["og:url"] == canonical and meta["og:locale"] == "es_ES", path
    descriptions.add(meta["description"])
    image = "img/itele-social.jpg"
    if relative == "ite-desfavorable/":
        image = "img/deficiencias/" + pictures[0]["imagen"]
    assert meta["og:image"] == site + base + image and (root / image).is_file(), path
    assert ("noindex" in meta["robots"]) == (github or relative not in public), path
    assert base + "img/edificios-referencia-tenue.svg" in page.text, path
    assert all(a.get("alt", "").strip() for a in page.elements("img")), path
    assert page.schemas and all(schema.get("@type") for schema in page.schemas), path
    assert all(marker not in page.text for marker in ("REVISAR", "Paso 01", "{{marca}}", "→")), path
    for tag, attrs in page.tags:
        for key in ["href", "src", "action"]:
            value = attrs.get(key, "")
            if not value:
                continue
            parts = urlsplit(value)
            if parts.scheme or parts.netloc:
                continue
            if value.startswith("#"):
                assert value[1:] in page.ids, (path, value)
                continue
            if key == "action":
                assert not github and parts.path.startswith("/"), path
                continue
            assert parts.path.startswith(base), (path, value, base)
            target = root / unquote(parts.path[len(base):])
            if target.is_dir():
                target = target / "index.html"
            assert target.is_file(), (path, value)
            if parts.fragment:
                assert parts.fragment in pages[target].ids, (path, value)
        if "data-bs-target" in attrs:
            assert attrs["data-bs-target"][1:] in page.ids, path
        for key in ["for", "aria-describedby", "aria-labelledby", "aria-controls"]:
            assert set(attrs.get(key, "").split()) <= set(page.ids), (path, attrs.get(key))

assert len(titles) == len(descriptions) == len(pages)
assert (root / ".nojekyll").is_file()
if github:
    assert not list(root.glob("sitemap*.xml"))
else:
    assert site + "/sitemap-index.xml" in read(root / "robots.txt")
    urls = {e.text for e in ET.parse(root / "sitemap-0.xml").iterfind(".//{*}loc")}
    assert urls == {site + "/" + path for path in public}, urls

form = pages[root / "contacto/index.html"].elements("form")
endpoint = os.getenv("PUBLIC_CONTACT_ENDPOINT", "" if github else "/api/contact")
assert [f.get("action") for f in form] == ([endpoint] if endpoint else []), form
assert len({q["id"] for q in questions}) == len(questions)
variants = {"": "inicio", "iee-leon/": "iee", "guias/": "guias"}
for route in public[:-1]:
    variant = variants.get(route, route.rstrip("/"))
    page = pages[root / route / "index.html"]
    expected_ids = {q["id"] for q in questions if variant == "guias" or variant in q["pages"]}
    actual_ids = {a["id"] for a in page.elements("div") if a.get("class") == "accordion-item"}
    assert actual_ids == expected_ids, (route, actual_ids ^ expected_ids)
    if variant == "guias":
        faq = next(s for s in page.schemas if s["@type"] == "FAQPage")
        assert len(faq["mainEntity"]) == len(questions)
print(f"{sys.argv[1]} · {len(pages)} páginas y {len(questions)} preguntas verificadas")
