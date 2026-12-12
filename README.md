# memory-play-app

Desktop memory-card game packaged with Electron. The npm package name is `Memory`. The previous README titled this project `memory-card-game`.

A sign-in form collects a name and an email. The game then shows six pairs of cards. The GitHub repository is [`stdm-la/memory-play-app`](https://github.com/stdm-la/memory-play-app) (private). Nothing in the source names STDM or one of its verticals (IT, Digital Marketing, Technical Support). TBD: to be confirmed by STDM.

## Stack

From `package.json` and the source tree:

- React 17.0.2, Create React App (`react-scripts` 4.0.0), `react-router-dom` 6.22.3 (`HashRouter` in `src/index.js`)
- Material UI (`@material-ui/core` 4.11.3) and Sass (`sass` 1.72.0)
- Electron 19.0.0 (`main`: `public/electron.js`) and `electron-builder` 23.0.0
- Windows installer target: NSIS (`build.appId` `com.memory`, `build.win.target` `nsis`)
- Yarn lockfile v1 (`yarn.lock`)

The previous README recorded Node.js v16 and Yarn 1.22.19. `package.json` has no `engines` field. TBD: to be confirmed by STDM.

## Status

Small demo, dormant since the last commit.

| Commit | Date | Author | Message |
| --- | --- | --- | --- |
| `83b425e` | 2024-03-23 | `topmaster29` | `final` (adds the application) |
| `4f73247` | 2024-03-24 | `topmaster29` | `update file path` |

GitHub created the repository on 2024-03-18. The last push is `2024-03-23T19:33:01Z`, which is commit `4f73247` (authored `2024-03-24 04:32 +0900`). `package.json` `author` is `Top`. The repository is private, has no description, license, or homepage, and is not flagged archived. The only branch is `master`. No pull requests were recorded before this documentation set.

## Install, run, and test

These are the commands recorded in the previous README or defined in `package.json`. They were not re-run while writing this file. Script details are in [docs/processes/local-setup.md](docs/processes/local-setup.md).

Install (previous README; `yarn.lock` is committed):

```bash
yarn
```

Start Create React App and Electron together:

```bash
npm start
```

`start` and `react-start` use Windows `cmd` `SET` (`SET BROWSER=none && ...`).

Test:

```bash
npm test
```

`npm test` runs `react-scripts test --env=jsdom`. The repository has no `*.test.js` or `*.spec.js` files.

Windows package (previous README: "to build exe"):

```bash
npm run release
```

`release` is `react-scripts build && electron-builder --publish=always`. `package.json` has no `publish` block and no `repository` field. TBD: to be confirmed by STDM.

Other scripts that exist: `npm run react-start`, `npm run react-build`, `npm run electron`, `npm run dist`, `npm run eject`.

## What the app does

- `src/index.js` routes `/` to `src/Signin.js` and `/app` to `src/App.js`.
- Sign-in submits `window.api.writeFile` with a line `` `\n${name}, ${email}` `` and then navigates to `/app`.
- `public/preload.js` appends that line to `C:/Users/Public/Documents/info.txt` (`flag: "a+"`). Commit `4f73247` changed this path from `D:/info.txt`.
- `readFileContent` in the same file reads `info.txt` beside `public/preload.js`. No `public/info.txt` is committed. The root file `info.txt` contains the text `name, email`. Sign-in does not call `readFileContent`.
- The game (`src/App.js`) shuffles two copies of six cards and counts moves. Images are `src/images/Pickachu.png`, `ButterFree.png`, `Charmander.png`, `Squirtle.png`, `Pidgetto.png`, `Bulbasaur.png`, and `pokeball.png` (card back). Best score is `localStorage` key `bestScore`.
- In development, Electron loads `http://localhost:3000`. Otherwise it loads `build/index.html`. The window is 800 by 700 (`public/electron.js`).

## Documentation

Process index: [docs/processes.md](docs/processes.md).
