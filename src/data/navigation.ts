import { withBase } from '../utils/url';

export type Path = `/${string}`;

export interface NavItem {
  label: string;
  href: Path;
}

export const mainNavLeft: NavItem[] = [
  { label: 'Home', href: withBase('/') },
  { label: 'Quiénes somos', href: withBase('/quienes-somos/') },
];

export const mainNavRight: NavItem[] = [{ label: 'Contacto', href: withBase('/contacto/') }];

export const servicesNav: NavItem[] = [
  { label: 'Logopedia', href: withBase('/logopedia/') },
  { label: 'Pedagogía', href: withBase('/pedagogia/') },
  { label: 'Psicología infantil', href: withBase('/psicologia/infantil/') },
  { label: 'Psicología adultos', href: withBase('/psicologia/adultos/') },
  { label: 'Fisioterapia', href: withBase('/fisioterapia/') },
];

export const legalNav: NavItem[] = [
  { label: 'Aviso legal', href: withBase('/aviso-legal/') },
  { label: 'Política de privacidad', href: withBase('/politica-de-privacidad/') },
  { label: 'Política de cookies', href: withBase('/politica-de-cookies/') },
  { label: 'Accesibilidad', href: withBase('/accesibilidad/') },
];

const breadcrumbNames: Record<string, string> = {
  'quienes-somos': 'Quiénes somos',
  logopedia: 'Logopedia',
  pedagogia: 'Pedagogía',
  psicologia: 'Psicología',
  infantil: 'Psicología infantil',
  adultos: 'Psicología adultos',
  fisioterapia: 'Fisioterapia',
  contacto: 'Contacto',
  'aviso-legal': 'Aviso legal',
  'politica-de-privacidad': 'Política de privacidad',
  'politica-de-cookies': 'Política de cookies',
  accesibilidad: 'Accesibilidad',
};

export function getBreadcrumbs(pathname: string): NavItem[] {
  const path = pathname.replace(withBase('/'), '/').replace(/^\//, '').replace(/\/$/, '');
  const segments = path ? path.split('/') : [];
  return [
    { label: 'Home', href: withBase('/') },
    ...segments.map((segment, i) => ({
      label: breadcrumbNames[segment] || segment,
      href: withBase(`/${segments.slice(0, i + 1).join('/')}/`),
    })),
  ];
}
