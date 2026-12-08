> Espejo en español de README.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés. Sincronizado en el commit este PR.

# memory-play-app

Juego de cartas de memoria de escritorio empaquetado con Electron. El nombre del paquete npm es `Memory`. El README anterior titulaba este proyecto `memory-card-game`.

Un formulario de ingreso recoge un nombre y un correo. El juego muestra después seis pares de cartas. El repositorio de GitHub es [`stdm-la/memory-play-app`](https://github.com/stdm-la/memory-play-app) (privado). Nada en el código nombra a STDM ni a una de sus verticales (IT, Digital Marketing y Technical Support). TBD: to be confirmed by STDM.

## Stack

Según `package.json` y el árbol de código:

- React 17.0.2, Create React App (`react-scripts` 4.0.0), `react-router-dom` 6.22.3 (`HashRouter` en `src/index.js`)
- Material UI (`@material-ui/core` 4.11.3) y Sass (`sass` 1.72.0)
- Electron 19.0.0 (`main`: `public/electron.js`) y `electron-builder` 23.0.0
- Objetivo del instalador de Windows: NSIS (`build.appId` `com.memory`, `build.win.target` `nsis`)
- Lockfile de Yarn v1 (`yarn.lock`)

El README anterior registraba Node.js v16 y Yarn 1.22.19. `package.json` no tiene campo `engines`. TBD: to be confirmed by STDM.

## Estado

Demo pequeña, inactiva desde el último commit.

| Commit | Fecha | Autor | Mensaje |
| --- | --- | --- | --- |
| `83b425e` | 2024-03-23 | `topmaster29` | `final` (agrega la aplicación) |
| `4f73247` | 2024-03-24 | `topmaster29` | `update file path` |

GitHub creó el repositorio el 2024-03-18. El último push es `2024-03-23T19:33:01Z`, que corresponde al commit `4f73247` (autoría `2024-03-24 04:32 +0900`). El campo `author` de `package.json` es `Top`. El repositorio es privado, no tiene descripción, licencia ni página de inicio, y no está marcado como archivado. La única rama es `master`. No había pull requests registrados antes de este conjunto de documentación.

## Instalar, ejecutar y probar

Estos son los comandos registrados en el README anterior o definidos en `package.json`. No se volvieron a ejecutar al escribir este archivo. El detalle de los scripts está en [docs/processes/local-setup.es.md](docs/processes/local-setup.es.md).

Instalación (README anterior; `yarn.lock` está en el repositorio):

```bash
yarn
```

Arrancar Create React App y Electron juntos:

```bash
npm start
```

`start` y `react-start` usan `SET` de `cmd` en Windows (`SET BROWSER=none && ...`).

Pruebas:

```bash
npm test
```

`npm test` ejecuta `react-scripts test --env=jsdom`. El repositorio no tiene archivos `*.test.js` ni `*.spec.js`.

Paquete para Windows (README anterior: "to build exe"):

```bash
npm run release
```

`release` es `react-scripts build && electron-builder --publish=always`. `package.json` no tiene bloque `publish` ni campo `repository`. TBD: to be confirmed by STDM.

Otros scripts que existen: `npm run react-start`, `npm run react-build`, `npm run electron`, `npm run dist`, `npm run eject`.

## Qué hace la aplicación

- `src/index.js` enruta `/` a `src/Signin.js` y `/app` a `src/App.js`.
- El ingreso envía `window.api.writeFile` con una línea `` `\n${name}, ${email}` `` y después navega a `/app`.
- `public/preload.js` agrega esa línea a `C:/Users/Public/Documents/info.txt` (`flag: "a+"`). El commit `4f73247` cambió esta ruta desde `D:/info.txt`.
- `readFileContent` en el mismo archivo lee `info.txt` junto a `public/preload.js`. No hay un `public/info.txt` en el repositorio. El archivo `info.txt` de la raíz contiene el texto `name, email`. La pantalla de ingreso no llama a `readFileContent`.
- El juego (`src/App.js`) baraja dos copias de seis cartas y cuenta los movimientos. Las imágenes son `src/images/Pickachu.png`, `ButterFree.png`, `Charmander.png`, `Squirtle.png`, `Pidgetto.png`, `Bulbasaur.png` y `pokeball.png` (reverso). La mejor puntuación es la clave `bestScore` de `localStorage`.
- En desarrollo, Electron carga `http://localhost:3000`. En caso contrario carga `build/index.html`. La ventana mide 800 por 700 (`public/electron.js`).

## Documentación

Índice de procesos: [docs/processes.es.md](docs/processes.es.md).
