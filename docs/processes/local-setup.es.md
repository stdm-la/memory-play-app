> Espejo en español de docs/processes/local-setup.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés. Sincronizado en el commit este PR.

# Configuración local

## Propósito

Instalar dependencias y ejecutar los scripts que `package.json` define para esta demo de cartas de memoria con Electron. Los comandos de abajo están copiados de `package.json` o del README anterior de la raíz. No se volvieron a ejecutar para esta página.

## Cadena de herramientas registrada en el repositorio

- README anterior: Node.js v16 y Yarn 1.22.19.
- `package.json` no tiene campo `engines`.
- `yarn.lock` empieza con `# yarn lockfile v1`.
- TBD: to be confirmed by STDM — si esas versiones de Node.js y Yarn siguen siendo necesarias.

La instalación quedó registrada como `yarn`. Los scripts de ejecución, prueba y empaquetado se invocan con `npm`, igual que el README anterior (`npm start`, `npm run release`).

## Instalación

Desde la raíz del repositorio:

```bash
yarn
```

`yarn` sin argumentos instala desde el `yarn.lock` del repositorio. `.gitignore` ignora `node_modules`.

## Ejecución

```bash
npm start
```

El script `start` es:

```text
concurrently "SET BROWSER=none && npm run react-start" "wait-on http://localhost:3000 && electron ."
```

`react-start` es `SET BROWSER=none && react-scripts start`. `SET` es sintaxis de `cmd` en Windows. El valor de `build.win.target` es `nsis`, y `public/preload.js` escribe bajo `C:/Users/Public/Documents`.

`public/electron.js` entonces:

- Carga `http://localhost:3000` cuando `electron-is-dev` es verdadero.
- Carga `file://${__dirname}/../build/index.html` en caso contrario (el directorio `build/` de Create React App).
- Abre una ventana de ancho 800 y alto 700.
- Fija el script de preload en `public/preload.js`. `"main"` en `package.json` es `public/electron.js`.

Scripts para un solo lado:

```bash
npm run react-start
npm run electron
```

`npm run electron` es `electron .`. Sin el servidor de desarrollo, ese proceso carga `build/index.html`, que produce `npm run react-build` (`react-scripts build`). `homepage` en `package.json` es `"./"`.

## Pruebas

```bash
npm test
```

`test` es `react-scripts test --env=jsdom`. El repositorio no contiene archivos `*.test.js` ni `*.spec.js`.

## Paquete de Windows

El README anterior decía "to build exe" con `npm run release`.

```bash
npm run react-build
npm run dist
npm run release
```

| Script | Comando en `package.json` |
| --- | --- |
| `react-build` | `react-scripts build` |
| `dist` | `electron-builder` |
| `release` | `react-scripts build && electron-builder --publish=always` |

`build.appId` es `com.memory`. `build.win.target` es `nsis`. `.gitignore` ignora `build` y `dist`.

`release` pasa `--publish=always`. `package.json` no tiene clave `publish` ni campo `repository`. TBD: to be confirmed by STDM.

`npm run eject` es `react-scripts eject`. Se lista porque el script existe. Esta página no lo usa.

## Archivo del ingreso

`src/Signin.js` cancela el envío por defecto del formulario, arma `` `\n${name}, ${email}` ``, llama a `window.api.writeFile` con esa cadena y navega a `/app`.

`writeFile` en `public/preload.js` agrega con `fs.writeFileSync` y `flag: "a+"` a `C:/Users/Public/Documents/info.txt`. El commit `4f73247` (2024-03-24, mensaje `update file path`) reemplazó la ruta anterior `D:/info.txt`.

`readFileContent` lee `path.resolve(__dirname, "info.txt")`, que es `info.txt` junto a `public/preload.js`. El repositorio no contiene `public/info.txt`. El `info.txt` de la raíz contiene `name, email`. `src/Signin.js` no llama a `readFileContent`.

## Rutas y datos del juego en ejecución

`src/index.js` usa `HashRouter`. `/` renderiza `Signin`. `/app` renderiza `App`. El mismo archivo incluye una ruta `render={() => <Redirect to="/" />}` y no importa `Redirect`. Esta página no registra una comprobación en ejecución de esa ruta.

`src/App.js` duplica y baraja seis cartas: `Pickachu.png`, `ButterFree.png`, `Charmander.png`, `Squirtle.png`, `Pidgetto.png` y `Bulbasaur.png` bajo `src/images/`. `src/card.js` usa `pokeball.png` como reverso. Los pares resueltos y el conteo de movimientos quedan en el estado del componente. La mejor puntuación es la clave `bestScore` de `localStorage`. Reiniciar navega a `/`.
