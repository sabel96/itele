// Envío del formulario a la API de ITELE.
(() => {
  const form = document.getElementById('formularioContacto');
  if (!form) return;
  const button = form.querySelector('[type="submit"]');
  const status = document.getElementById('estadoFormulario');
  // Activar mensajes propios solo cuando JavaScript está disponible.
  form.noValidate = true;
  const names = ['nombre', 'email', 'telefono', 'municipio', 'mensaje', 'consent'];
  const touched = new Set();
  let attempted = false;
  const inputs = names.map(name => form.elements.namedItem(name));
  const feedback = new Map();
  for (const input of inputs) {
    const message = document.createElement('p');
    message.id = `${input.id}-error`;
    message.className = 'field-error';
    message.hidden = true;
    const container = input.type === 'checkbox' ? input.closest('.form-check') : input.parentElement;
    container.append(message);
    input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'), message.id].filter(Boolean).join(' '));
    feedback.set(input, message);
  }
  function errorFor(input) {
    const value = input.value.trim();
    if (input.name === 'consent') return input.checked ? '' : 'Debes aceptar la política de privacidad para enviar tu consulta.';
    if (input.required && !value) {
      return { nombre: 'Indica tu nombre y apellidos.', email: 'Indica un correo electrónico para poder responderte.', municipio: 'Indica el municipio donde está el edificio.' }[input.name];
    }
    if (!value) return '';
    if (input.maxLength > 0 && value.length > input.maxLength) return `Utiliza como máximo ${input.maxLength} caracteres.`;
    if (['nombre', 'municipio'].includes(input.name) && /[\r\n\0]/.test(value)) return 'Escribe este dato en una sola línea.';
    if (input.name === 'email') {
      // Mismo formato de correo admitido por el esquema Zod del backend.
      const emailPattern = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
      if (!emailPattern.test(value)) return 'Introduce un correo válido, por ejemplo: nombre@dominio.es.';
    }
    if (input.name === 'telefono' && !/^[0-9+().\s-]*$/.test(value)) return 'Utiliza números y, si lo necesitas, +, espacios, guiones o paréntesis.';
    return '';
  }
  function validate(input) {
    const error = errorFor(input);
    const message = feedback.get(input);
    message.textContent = error;
    message.hidden = !error;
    input.classList.toggle('is-invalid', Boolean(error));
    if (error) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    return !error;
  }
  for (const input of inputs) {
    input.addEventListener('blur', () => {
      touched.add(input);
      validate(input);
    });
    const update = () => {
      if (attempted || touched.has(input)) validate(input);
      if (status.dataset.validation === 'true') {
        status.textContent = '';
        delete status.dataset.validation;
      }
    };
    input.addEventListener('input', update);
    input.addEventListener('change', update);
  }
  function validateForm() {
    attempted = true;
    const invalid = inputs.filter(input => !validate(input));
    if (!invalid.length) return true;
    status.textContent = invalid.length === 1 ? 'Revisa el campo señalado antes de enviar.' : `Revisa los ${invalid.length} campos señalados antes de enviar.`;
    status.dataset.validation = 'true';
    invalid[0].focus();
    invalid[0].scrollIntoView({ block: 'center', behavior: 'auto' });
    return false;
  }
  function resetValidation() {
    attempted = false;
    touched.clear();
    delete status.dataset.validation;
    for (const input of inputs) {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      feedback.get(input).textContent = '';
      feedback.get(input).hidden = true;
    }
  }

  let busy = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || !validateForm()) return;
    delete status.dataset.validation;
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
        resetValidation();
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
