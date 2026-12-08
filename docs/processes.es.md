> Espejo en español de docs/processes.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés. Sincronizado en el commit este PR.

# Procesos

El inglés es la fuente de verdad de este conjunto. Cada página en inglés tiene un espejo en español llamado `<file>.es.md` en el mismo directorio.

## Propósito y alcance

Este índice describe el repositorio `stdm-la/memory-play-app` tal como está en git y en GitHub: una demo pequeña de cartas de memoria con Electron. Cubre la configuración del repositorio, el historial de ramas que sí está registrado y la configuración local.

El código no nombra a STDM (stdm-la.com, Costa Rica) ni a una vertical (IT, Digital Marketing y Technical Support). TBD: to be confirmed by STDM.

Estas páginas son solo documentación. No cambian código de la aplicación, configuración, CI ni archivos de despliegue.

## Configuración del repositorio

- Repositorio de GitHub `stdm-la/memory-play-app`, privado, rama por defecto `master`. Creado el 2024-03-18.
- Idioma que reporta GitHub: JavaScript. Sin descripción, temas, página de inicio ni licencia.
- El repositorio no está marcado como archivado. El último push es `2024-03-23T19:33:01Z`.
- Dos commits, ambos de `topmaster29`. El campo `author` de `package.json` es `Top`.
  - `83b425e` (2024-03-23) `final` — agrega la aplicación, `yarn.lock` y el README anterior.
  - `4f73247` (2024-03-24) `update file path` — cambia la ruta de escritura del ingreso en `public/preload.js` de `D:/info.txt` a `C:/Users/Public/Documents/info.txt`.
- `master` es la única rama. GitHub reporta `master` como no protegida. No había pull requests listados en este repositorio (abiertos o cerrados) antes de este conjunto de documentación.
- No hay directorio `.github`, no hay workflows de GitHub Actions (lista de workflows `total_count` 0), no hay plantillas de issues, no hay archivo `CONTRIBUTING` ni plantilla de pull request.
- Las dependencias están fijadas con un lockfile de Yarn v1. El README anterior registraba Node.js v16 y Yarn 1.22.19. `package.json` no tiene campo `engines`. TBD: to be confirmed by STDM.
- `.gitignore` lista `./node_modules`, `node_modules`, `build` y `dist`.

## Flujo de ramas y pull requests

Historial registrado, no una política escrita (el repositorio no tiene guía de contribución):

- Los dos commits llegaron directo a `master`.
- No existen otras ramas locales ni remotas.
- No se han abierto, fusionado ni cerrado pull requests.
- La configuración de GitHub del repositorio permite squash merge, merge commit y rebase merge. `delete_branch_on_merge` es false. El auto-merge está desactivado.
- Revisiones obligatorias, checks de estado obligatorios y quién puede hacer push a `master` no están definidos en la rama (`protected: false`). TBD: to be confirmed by STDM.

Este conjunto de documentación es el primer pull request. Por sí solo no establece una regla de nombres de rama para el trabajo posterior.

## Mapa de procesos

- [Configuración local](processes/local-setup.es.md) — comandos de instalación, ejecución, prueba y paquete de Windows definidos en `package.json`, más el archivo que escribe el ingreso.

No hay `ci.md`: el repositorio no tiene workflows de GitHub Actions ni otra configuración de CI. No hay `deployment.md`: no hay Dockerfile, configuración de GitHub Pages ni manifiesto de hosting. El empaquetado de Windows son los scripts de `electron-builder` en la configuración local. No hay un `testing.md` aparte: `npm test` existe y está documentado en la configuración local; el árbol no tiene archivos de prueba.

## Seguimientos conocidos

- TBD: to be confirmed by STDM — qué vertical es dueña de este repositorio y si la demo sigue en mantenimiento.
- TBD: to be confirmed by STDM — versiones de Node.js y Yarn. El README anterior registraba Node.js v16 y Yarn 1.22.19. `package.json` no tiene campo `engines`. `yarn.lock` es lockfile v1.
- TBD: to be confirmed by STDM — `npm run release` pasa `--publish=always` a `electron-builder`, y `package.json` no tiene configuración `publish` ni campo `repository`.
- TBD: to be confirmed by STDM — protección de rama, revisores obligatorios y quién puede hacer push a `master`.
- `start` y `react-start` usan `SET` de `cmd` en Windows. `package.json` no define una forma de esos scripts para otros sistemas.
- `public/preload.js` escribe en la ruta fija `C:/Users/Public/Documents/info.txt`.
- `src/index.js` incluye `render={() => <Redirect to="/" />}` y no importa `Redirect`. Esta pasada de documentación no ejecutó la aplicación.
- `npm test` es `react-scripts test --env=jsdom`. No hay archivos `*.test.js` ni `*.spec.js` en el árbol.
- No hay workflows de GitHub Actions configurados.
- No se encontraron archivos de documentación que existan solo en español. El `info.txt` de la raíz es el texto `name, email`, no un documento.
