export const links = [
  ['/', 'ITE'],
  ['/iee-leon/', 'IEE'],
  ['/precio-ite-leon/', 'Precio'],
  ['/guias/', 'Guías'],
];
export type GuideCard = [path: string, title: string, text: string];

export const portada: GuideCard = [
  '/',
  'Inspección Técnica de Edificios en León',
  'Conoce qué revisamos en la visita, cómo preparamos el informe y qué documentación te entregamos',
];

export const guides: GuideCard[] = [
  [
    '/ite-leon-obligatoria/',
    '¿Cuándo es obligatorio pasar la ITE?',
    'Comprueba la antigüedad, los plazos y el padrón de León',
  ],
  [
    '/precio-ite-leon/',
    '¿Cuánto cuesta una ITE en León?',
    'Descubre qué incluye el presupuesto y cómo se valoran las visitas',
  ],
  [
    '/ite-desfavorable/',
    '¿Qué hago si la ITE es desfavorable?',
    'Revisa las deficiencias y los pasos para acreditar su corrección',
  ],
];
