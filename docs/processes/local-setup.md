# Local setup

## Purpose

Install dependencies and run the scripts `package.json` defines for this Electron memory-card demo. Commands below are copied from `package.json` or from the previous root README. They were not re-run for this page.

## Toolchain recorded in the repo

- Previous README: Node.js v16 and Yarn 1.22.19.
- `package.json` has no `engines` field.
- `yarn.lock` begins with `# yarn lockfile v1`.
- TBD: to be confirmed by STDM — whether those Node.js and Yarn versions are still required.

Install was recorded as `yarn`. The run, test, and package scripts are invoked with `npm`, matching the previous README (`npm start`, `npm run release`).

## Install

From the repository root:

```bash
yarn
```

`yarn` with no arguments installs from the committed `yarn.lock`. `.gitignore` ignores `node_modules`.

## Run

```bash
npm start
```

The `start` script is:

```text
concurrently "SET BROWSER=none && npm run react-start" "wait-on http://localhost:3000 && electron ."
```

`react-start` is `SET BROWSER=none && react-scripts start`. `SET` is Windows `cmd` syntax. The `build.win.target` value is `nsis`, and `public/preload.js` writes under `C:/Users/Public/Documents`.

`public/electron.js` then:

- Loads `http://localhost:3000` when `electron-is-dev` is true.
- Loads `file://${__dirname}/../build/index.html` otherwise (the Create React App `build/` directory).
- Opens a window of width 800 and height 700.
- Sets the preload script to `public/preload.js`. `"main"` in `package.json` is `public/electron.js`.

Scripts for one side only:

```bash
npm run react-start
npm run electron
```

`npm run electron` is `electron .`. Without the dev server, that process loads `build/index.html`, which `npm run react-build` produces (`react-scripts build`). `homepage` in `package.json` is `"./"`.

## Test

```bash
npm test
```

`test` is `react-scripts test --env=jsdom`. The repository contains no `*.test.js` or `*.spec.js` files.

## Windows package

The previous README said "to build exe" with `npm run release`.

```bash
npm run react-build
npm run dist
npm run release
```

| Script | Command in `package.json` |
| --- | --- |
| `react-build` | `react-scripts build` |
| `dist` | `electron-builder` |
| `release` | `react-scripts build && electron-builder --publish=always` |

`build.appId` is `com.memory`. `build.win.target` is `nsis`. `.gitignore` ignores `build` and `dist`.

`release` passes `--publish=always`. `package.json` has no `publish` key and no `repository` field. TBD: to be confirmed by STDM.

`npm run eject` is `react-scripts eject`. It is listed because the script exists. This page does not use it.

## Sign-in file

`src/Signin.js` prevents the form default, builds `` `\n${name}, ${email}` ``, calls `window.api.writeFile` with that string, and navigates to `/app`.

`writeFile` in `public/preload.js` appends with `fs.writeFileSync` and `flag: "a+"` to `C:/Users/Public/Documents/info.txt`. Commit `4f73247` (2024-03-24, message `update file path`) replaced the previous path `D:/info.txt`.

`readFileContent` reads `path.resolve(__dirname, "info.txt")`, which is `info.txt` next to `public/preload.js`. The repository does not contain `public/info.txt`. Root `info.txt` contains `name, email`. `src/Signin.js` does not call `readFileContent`.

## Routes and game data used at runtime

`src/index.js` uses `HashRouter`. `/` renders `Signin`. `/app` renders `App`. The same file includes a route `render={() => <Redirect to="/" />}` and does not import `Redirect`. This page does not record a runtime check of that route.

`src/App.js` duplicates and shuffles six cards: `Pickachu.png`, `ButterFree.png`, `Charmander.png`, `Squirtle.png`, `Pidgetto.png`, and `Bulbasaur.png` under `src/images/`. `src/card.js` uses `pokeball.png` as the card back. Cleared pairs and the move count stay in component state. The best score is `localStorage` key `bestScore`. Restart navigates to `/`.
