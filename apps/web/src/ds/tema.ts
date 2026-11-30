/** Tema claro/oscuro: sigue al sistema por defecto; la elección manual se guarda en este navegador. */
export type PreferenciaTema = 'sistema' | 'claro' | 'oscuro';
const CLAVE = 'franco.tema';

export function leerTema(): PreferenciaTema {
  try {
    const v = localStorage.getItem(CLAVE);
    return v === 'claro' || v === 'oscuro' ? v : 'sistema';
  } catch {
    return 'sistema';
  }
}

export function aplicarTema(t: PreferenciaTema): void {
  const raiz = document.documentElement;
  if (t === 'sistema') raiz.removeAttribute('data-tema');
  else raiz.setAttribute('data-tema', t);
  try {
    if (t === 'sistema') localStorage.removeItem(CLAVE);
    else localStorage.setItem(CLAVE, t);
  } catch {
    // Almacenamiento no disponible (modo privado o bloqueado): el tema vale solo para esta sesión.
  }
}

export function siguienteTema(t: PreferenciaTema): PreferenciaTema {
  return t === 'sistema' ? 'claro' : t === 'claro' ? 'oscuro' : 'sistema';
}
