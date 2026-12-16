import datos from './itele.json';

// Solo para las plantillas de Astro. Los datos fiscales no se exportan al JSON-LD.
export const { titular, contacto, profesional, marca, normativaProfesional, fuentesITE } = datos;
export const dominio = import.meta.env.PUBLIC_ITELE_DOMAIN || datos.dominio;
function normalizar(valor: string) {
  const numero = valor.replace(/[ ()-]/g, '');
  if (!/^\+[1-9]\d{6,14}$/.test(numero))
    throw new Error('Revisa el teléfono en itele.json. Usa prefijo internacional con +');
  return numero;
}
const telefono = normalizar(contacto.telefono);
const whatsapp = normalizar(contacto.whatsapp || telefono);
export const telefonoVisible = telefono.replace(/^\+34(\d{3})(\d{2})(\d{2})(\d{2})$/, '$1 $2 $3 $4');
export const enlaces = {
  telefono: 'tel:' + telefono,
  correo: 'mailto:' + contacto.correo,
  whatsapp: 'https://wa.me/' + whatsapp.slice(1),
};
export const business = {
  name: marca,
  email: contacto.correo,
  telephone: telefono,
  areaServed: datos.zona,
  employee: { '@type': 'Person', name: titular.nombre, jobTitle: profesional.titulo },
};
