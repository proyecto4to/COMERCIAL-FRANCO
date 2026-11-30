---
id: "PV-ART-GIT"
titulo: "Repositorio git COMERCIAL-FRANCO"
tipo: "artefacto"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Clon de un repo privado de GitHub con 2 commits del 29/11/2026 que versiona el exe, el rar y los ini con secretos; recomendaciones de limpieza."
fuentes: ["COMERCIAL-FRANCO/.git"]
tags: ["puntov/artefacto", "git", "riesgo"]
actualizado: "2026-11-29"
---

# Repositorio git `COMERCIAL-FRANCO/`

| Dato | Valor | Estado |
|---|---|---|
| Remoto | `origin` → `https://github.com/<cuenta-del-usuario>/COMERCIAL-FRANCO.git` (el nombre de la cuenta se omite; ver `git remote -v`) | VERIFICADA |
| Visibilidad | **Privado**: la API y `raw.githubusercontent.com` sin autenticar responden 404 | VERIFICADA (29/11/2026) |
| Rama | `main`, igual a `origin/main` (el push se hizo) | VERIFICADA |
| Commits | `d7b8629` «Initial commit» (2026-11-29 14:32 −03, solo README) · `e7b9bfb` «1» (14:38) | VERIFICADA |
| Contenido de `HEAD` | `BaseDeDatos.rar`, `PuntoV.exe`, `README.md`, `aBase.ini`, los dos `Sin confirmar *.crdownload` | VERIFICADA (`git ls-tree`) |
| README | Título y una línea con el dueño y la localidad | VERIFICADA |
| `.gitignore` | No hay | VERIFICADA |

## Historia (reconstruida)
1. 14:32: se crea el repositorio en GitHub con un README.
2. 14:37: se clona dentro de la carpeta `COMERCIAL-FRANCO`. Ese mismo minuto se renombra la carpeta del proyecto (antes `COMERCIALFRANCO`).
3. 14:38: se copian los 5 archivos y se hace el commit «1».
4. 14:39: push y fetch (`FETCH_HEAD`).

## Problemas (ver [[registro-de-riesgos]])
- **R-002:** el commit «1» guarda credenciales de servidores ajenos (`Sin confirmar 513077.crdownload`) y la contraseña `BDPW`. Borrarlas en un commit nuevo no alcanza: quedan en el historial.
- **R-013:** la base comprimida con datos personales de clientes está en GitHub. Es privado, pero igual queda en un tercero.
- **R-014:** `PuntoV.exe` es software de TURING/EGsys. Versionarlo en un repositorio, aunque sea privado, puede violar su licencia; si se hace público, seguro.
- Los mensajes de commit («1») no describen el cambio.

## Recomendación (PROPUESTA; requiere decisión del usuario)
Si el repositorio va a alojar un **sistema propio**, empezar uno limpio sin los artefactos de PuntoV. Si se conserva este: `git filter-repo --path "Sin confirmar 513077.crdownload" --invert-paths` (y lo mismo para `.rar`/`.exe`), `push --force` y `.gitignore` con `*.rar *.exe *.ini *.crdownload`. Esta bóveda está **fuera** del repositorio a propósito ([[decisiones]] D-A02) y no tiene secretos, así que podría versionarse.
