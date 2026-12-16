const header = document.getElementById('cabecera');
if (header) {
  const measure = () =>
    document.documentElement.style.setProperty(
      '--altura-navbar',
      header.getBoundingClientRect().height + 'px',
    );
  measure();
  new ResizeObserver(measure).observe(header);
}

const form = document.getElementById('formularioContacto');
if (form) configurarConsulta(form);

function configurarConsulta(form) {
  const button = form.querySelector('[type=submit]');
  const prueba = form.dataset.prueba === 'local';
  const fields = form.elements;
  const status = document.getElementById('estadoFormulario');
  const contact = document.getElementById('alternativas');
  const confirmation = document.getElementById('recibido');
  const hint = document.getElementById('pista');
  const normal = hint.textContent;
  const params = new URLSearchParams(location.search);
  const origen = params.get('origen') === 'ite-desfavorable';
  const servicio = params.get('servicio');
  const radios = Array.from(form.querySelectorAll('[name=servicio]'));
  const keys = [
    'servicio',
    'nombre',
    'municipio',
    'direccion',
    'telefono',
    'email',
    'medio',
    'mensaje',
    'consent',
  ];
  const controls = (key) =>
    key === 'medio' ? [fields.telefono, fields.email] : key === 'servicio' ? radios : [fields[key]];
  const errors = (key) => document.getElementById('error-' + key);
  const val = (key) => fields[key].value.trim();
  if (radios.some((r) => r.value === servicio)) fields.servicio.value = servicio;
  function contextualizar() {
    if (val('servicio') === 'iee') {
      hint.textContent =
        'Puedes indicarnos para qué trámite necesitas el IEE y cuántas plantas, viviendas y locales tiene el edificio';
    } else if (val('servicio') === 'ite') {
      hint.textContent =
        'Puedes indicarnos el número de plantas, viviendas y locales del edificio o cualquier otra información que consideres relevante';
    } else {
      hint.textContent = origen
        ? 'Cuéntanos qué deficiencias se han detectado o qué dudas tienes sobre el informe'
        : normal;
    }
  }
  contextualizar();
  function message(key) {
    if (key === 'medio')
      return val('email') || val('telefono')
        ? ''
        : 'Necesitamos un teléfono o un correo electrónico para poder responderte';
    if (key === 'consent')
      return fields.consent.checked ? '' : 'Necesitamos tu autorización para atender la consulta';
    const value = val(key);
    if (!value)
      return (
        {
          servicio: 'Selecciona una opción',
          nombre: 'Indícanos tu nombre',
          municipio: 'Indícanos el municipio donde se encuentra el edificio',
        }[key] || ''
      );
    if (
      key === 'email' &&
      (fields.email.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(value))
    )
      return 'Revisa la dirección de correo electrónico';
    if (
      key === 'telefono' &&
      (!/^\+?[0-9() .-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g, '')))
    )
      return 'Revisa el número de teléfono';
    const max = fields[key].maxLength;
    return max > 0 && value.length > max ? 'Utiliza como máximo ' + max + ' caracteres' : '';
  }
  function validate(key) {
    const error = message(key);
    const block = errors(key);
    block.hidden = !error;
    block.textContent = error;
    for (const control of controls(key)) {
      const bad =
        Boolean(error) ||
        (['telefono', 'email'].includes(control.name) &&
          (!errors(control.name).hidden || !errors('medio').hidden));
      control.classList.toggle('is-invalid', bad);
      if (bad) control.setAttribute('aria-invalid', 'true');
      else control.removeAttribute('aria-invalid');
    }
    return !error;
  }
  let attempted = false;
  form.addEventListener('input', ({ target }) => {
    const key = target.name;
    if (key === 'servicio') contextualizar();
    if (keys.includes(key) && (attempted || !errors(key).hidden)) validate(key);
    if (['telefono', 'email'].includes(key) && attempted) validate('medio');
  });
  form.addEventListener('focusout', ({ target }) => {
    if (['email', 'telefono'].includes(target.name) && val(target.name)) validate(target.name);
  });
  let busy = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    attempted = true;
    contact.hidden = true;
    status.textContent = '';
    const invalid = keys.filter((k) => !validate(k));
    if (invalid.length) {
      controls(invalid[0])[0].focus();
      return;
    }
    // Sin API se validan los campos localmente y nunca se construye ni se envía la solicitud.
    if (prueba) {
      status.textContent = 'Modo de prueba. No se ha enviado ningún correo';
      return;
    }
    const payload = Object.fromEntries(
      ['servicio', 'nombre', 'municipio', 'telefono', 'email', 'direccion', 'mensaje', 'website'].map(
        (k) => [k, val(k)],
      ),
    );
    payload.consent = fields.consent.checked;
    busy = true;
    button.disabled = true;
    button.textContent = 'Enviando consulta…';
    form.setAttribute('aria-busy', 'true');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
        credentials: 'same-origin',
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.ok === true && !data.preview) {
        form.reset();
        form.hidden = true;
        confirmation.hidden = false;
        confirmation.focus();
      } else if (data?.preview) {
        status.textContent = 'Modo de prueba. No se ha enviado ningún correo';
      } else if (
        data?.ok === false ||
        (response.status >= 400 && response.status < 500 && response.status !== 408)
      ) {
        status.textContent =
          'No hemos podido enviar tu consulta. Inténtalo de nuevo más tarde o contacta directamente con nosotros';
        contact.hidden = false;
      } else {
        throw new Error('Sin confirmación');
      }
    } catch {
      status.textContent =
        'No hemos podido confirmar el envío. Es posible que hayamos recibido tu consulta. Si tienes dudas, puedes contactar directamente con nosotros';
      contact.hidden = false;
    } finally {
      clearTimeout(timeout);
      busy = false;
      button.disabled = false;
      button.textContent = 'Enviar consulta';
      form.removeAttribute('aria-busy');
    }
  });
  form.noValidate = true;
  if (prueba) button.disabled = false;
}
