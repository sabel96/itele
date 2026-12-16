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
selections = json.loads(read("src/data/faq-por-pagina.json"))
province = json.loads(read("src/data/provincia.json"))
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
    css = " ".join(read(root / a["href"][len(base):]) for a in page.elements("link")
                   if a.get("rel") == "stylesheet" and a["href"].startswith(base))
    for variant in ["escritorio", "tablet", "movil"]:
        files = list((root / "_astro").glob("edificios-referencia-tenue-" + variant + ".*.svg"))
        assert len(files) == 1 and base + files[0].relative_to(root).as_posix() in css, (path, variant)
    assert "--architecture-image" not in page.elements("body")[0].get("style", ""), path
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

contact = pages[root / "contacto/index.html"]
forms = contact.elements("form")
assert len(forms) == 1 and forms[0]["id"] == "formularioContacto", forms
form = forms[0]
endpoint = os.getenv("PUBLIC_CONTACT_ENDPOINT")
if endpoint is not None:
    assert form.get("action", "") == endpoint, form
if form.get("data-prueba") == "local":
    assert not form.get("action") and form.get("method") == "dialog", form
    assert "avisoPrueba" in contact.ids and "Formulario de prueba" in contact.text
else:
    assert form.get("method") == "post" and form.get("action"), form
    if github:
        assert form["action"].startswith("https://"), form
    assert "avisoPrueba" not in contact.ids
assert [e["value"] for e in contact.elements("input") if e.get("name") == "servicio"] == [
    "ite", "iee", "orientacion"]
assert {"nombre", "municipio", "email", "telefono", "direccion", "mensaje", "consent",
        "estadoFormulario", "recibido", "pista"} <= set(contact.ids)
assert len({q["id"] for q in questions}) == len(questions)
variants = {"": "inicio", "iee-leon/": "iee", "guias/": "guias"}
for route in public[:-1]:
    variant = variants.get(route, route.rstrip("/"))
    page = pages[root / route / "index.html"]
    actual_ids = [a["id"] for a in page.elements("div") if a.get("class") == "accordion-item"]
    if variant == "guias":
        assert set(actual_ids) == {q["id"] for q in questions}
        faq = next(s for s in page.schemas if s["@type"] == "FAQPage")
        assert len(faq["mainEntity"]) == len(questions)
    else:
        assert actual_ids == selections[variant], (route, actual_ids)
    if variant not in ("inicio", "guias"):
        destinations = ["", "ite-leon-obligatoria/", "precio-ite-leon/", "ite-desfavorable/"]
        destinations.remove("precio-ite-leon/" if variant == "iee" else route)
        links = [a["href"] for a in page.elements("a") if "guide-card" in a.get("class", "").split()]
        assert links == [base + dest for dest in destinations], (route, links)

obligation = pages[root / "ite-leon-obligatoria/index.html"]
links = [a["href"] for a in obligation.elements("a")]
for service in ("ite", "orientacion"):
    assert base + "contacto/?servicio=" + service in links, service
for year in company["fuentesITE"]["padrones"]:
    assert year["url"] in links and str(year["inspeccion"]) in obligation.text, year
assert len(obligation.elements("details")) == 2
assert len(obligation.elements("tr")) == 1 + len(province["supuestos"])
for area in province["areas"]:
    assert all(town in obligation.text for town in area["municipios"])
negative = pages[root / "ite-desfavorable/index.html"]
assert "Te ayudamos a resolver una ITE desfavorable" in negative.text
for picture in pictures:
    assert any(img["src"] == base + "img/deficiencias/" + picture["imagen"]
               and img["alt"] == picture["alt"] for img in negative.elements("img"))
print(f"{sys.argv[1]} · {len(pages)} páginas y {len(questions)} preguntas verificadas")
