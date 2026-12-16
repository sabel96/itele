"""Verifica los datos en dist después de compilar el sitio."""
from pathlib import Path
import json, re, html
from urllib.parse import unquote
from sys import argv

root = Path("dist")
data = json.loads(Path("src/data/itele.json").read_text(encoding="utf-8"))
holder = data["titular"]
pro = data["profesional"]
contact = data["contacto"]
phone = re.sub(r"[ ()-]", "", contact["telefono"])
wa = re.sub(r"\D", "", contact["whatsapp"] or phone)
pages = {p.relative_to(root).as_posix(): html.unescape(p.read_text(encoding="utf-8")) for p in root.rglob("*.html")}
legal = pages["aviso-legal/index.html"]
for value in (holder["nombre"], holder["nif"], holder["domicilio"], pro["paisExpedicion"], pro["titulo"], pro["colegio"], pro["numeroColegiado"], *[v["url"] for v in data["normativaProfesional"]]):
    assert value in legal, "Falta un dato de identificación en el aviso legal"
for path, page in pages.items():
    assert '{{marca}}' not in page and data["marca"] in page, path
    if path != "aviso-legal/index.html":
        assert holder["nif"] not in page and holder["domicilio"] not in page, path
    schema = json.loads(re.search(r'<script type="application/ld[+]json">(.*?)</script>',page)[1])
    assert schema["telephone"] == phone and schema["email"] == contact["correo"], path
    assert schema["employee"]["name"] == holder["nombre"], path
    assert schema["name"] == data["marca"] and schema["employee"]["jobTitle"] == pro["titulo"], path
    assert holder["nif"] not in str(schema) and holder["domicilio"] not in str(schema), path
for name in ("index.html","contacto/index.html","ite-desfavorable/index.html"):
    for target in ("mailto:"+contact["correo"], "tel:"+phone, "https://wa.me/"+wa):
        assert target in pages[name], (name, "Falta un enlace de contacto")
assert contact["linkedin"] in unquote(pages["index.html"])
assert pro["numeroColegiado"] in pages["index.html"]
assert holder["nombre"] in pages["privacidad/index.html"]
assert data["fuentesITE"]["ultimaRevision"] in pages["ite-desfavorable/index.html"]
for p in root.rglob("*"):
    if p.is_file() and p.suffix in [".js", ".css", ".json", ".xml", ".map", ".txt"]:
        assert holder["nif"].encode() not in p.read_bytes() and holder["domicilio"].encode() not in p.read_bytes(), p
print(f"Datos, enlaces y separación de datos fiscales verificados en {len(pages)} páginas")

# Las páginas legales comparten plantilla y tienen fechas independientes.
legales = {"aviso-legal": "avisoLegal", "privacidad": "privacidad", "cookies": "cookies"}
for path, page in pages.items():
    key = legales.get(path.split('/')[0])
    header = page.split('</header>', 1)[0]
    assert ('Solicitar presupuesto' in header) == (key is None), path
    if key:
        date = data["actualizacionLegal"][key]
        assert page.count('Última actualización:') == 1, path
        assert f'<time datetime="{date}"' in page, path
        assert 'Solicitar presupuesto' not in page, path
    else:
        assert 'Última actualización:' not in page, path
assert 'Legislación aplicable y jurisdicción' in legal
assert 'Se permite la descarga, impresión y distribución gratuita' in legal
assert 'puedes escribirnos a <a href="mailto:' + contact['correo'] in legal
print('Aviso legal, fechas y botones de presupuesto verificados')
