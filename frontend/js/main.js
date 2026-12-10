// Envío del formulario a la API de ITELE.
(() => {
  const form = document.getElementById('formularioContacto');
  if (!form) return;
  const button = form.querySelector('[type="submit"]');
  const status = document.getElementById('estadoFormulario');
  let busy = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || !form.reportValidity()) return;
    const fields = new FormData(form);
    const payload = Object.fromEntries(['servicio', 'nombre', 'email', 'telefono', 'municipio', 'mensaje', 'website'].map(k => [k, String(fields.get(k) ?? '')]));
    payload.consent = fields.get('consent') === 'on';
    busy = true;
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    button.textContent = 'Enviando…';
    status.textContent = 'Enviando tu consulta…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45000);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), signal: controller.signal, credentials: 'same-origin',
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.ok === true) {
        form.reset();
        status.textContent = 'Tu consulta se ha enviado correctamente. Te responderemos lo antes posible.';
      } else if (response.ok && data?.preview) {
        status.textContent = 'Modo de prueba: datos válidos. No se ha enviado ningún correo.';
      } else {
        status.textContent = data?.error || 'No hemos podido confirmar el envío. Contacta por teléfono o correo.';
      }
    } catch {
      status.textContent = 'No hemos podido confirmar el envío. Puede haberse procesado; evita repetirlo inmediatamente y contacta por teléfono o correo.';
    } finally {
      clearTimeout(timeout);
      busy = false;
      button.disabled = false;
      button.textContent = 'Enviar consulta';
      form.removeAttribute('aria-busy');
    }
  });
})();

// Navegación y altura de la cabecera.
(() => {
    const cabecera = document.getElementById("cabecera");
    const menu = document.getElementById("menuPrincipal");
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

    function medirCabecera() {
      document.documentElement.style.setProperty(
        "--altura-navbar", `${cabecera.getBoundingClientRect().height}px`
      );
    }

    if (!cabecera || !menu) return;
    medirCabecera();
    new ResizeObserver(medirCabecera).observe(cabecera);

    function irA(destino, hash) {
      medirCabecera();
      destino.setAttribute("tabindex", "-1");
      destino.focus({ preventScroll: true });
      destino.scrollIntoView({
        block: "start",
        behavior: reducirMovimiento.matches ? "instant" : "smooth"
      });
      if (location.hash !== hash) history.pushState(null, "", hash);
    }

    document.querySelectorAll('a[href^="#"]').forEach((enlace) => {
      enlace.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const hash = enlace.getAttribute("href");
        const destino = document.getElementById(hash.slice(1));
        if (!destino) return;
        event.preventDefault();

        const menuMovil = window.matchMedia("(max-width: 991.98px)").matches;
        if (menuMovil && window.bootstrap &&
            (menu.classList.contains("show") || menu.classList.contains("collapsing"))) {
          const instancia = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
          menu.addEventListener("hidden.bs.collapse", () => irA(destino, hash), { once: true });
          if (menu.classList.contains("collapsing") &&
              document.querySelector(".navbar-toggler").getAttribute("aria-expanded") === "true") {
            menu.addEventListener("shown.bs.collapse", () => instancia.hide(), { once: true });
          } else {
            instancia.hide();
          }
        } else {
          irA(destino, hash);
        }
      });
    });

    window.addEventListener("load", () => {
      medirCabecera();
      const destino = document.getElementById(location.hash.slice(1));
      if (destino) destino.scrollIntoView({ block: "start", behavior: "instant" });
    });
  
})();
