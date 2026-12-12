# Processes

English is the source of truth for this set. Each English page has a Spanish mirror named `<file>.es.md` in the same directory.

## Purpose and scope

This index describes the `stdm-la/memory-play-app` repository as it is in git and on GitHub: a small Electron memory-card demo. It covers repository setup, the branch history that is actually recorded, and local setup.

The source does not name STDM (stdm-la.com, Costa Rica) or a vertical (IT, Digital Marketing, Technical Support). TBD: to be confirmed by STDM.

These pages are documentation only. They do not change application code, configuration, CI, or deploy files.

## Repository setup

- GitHub repository `stdm-la/memory-play-app`, private, default branch `master`. Created 2024-03-18.
- Language reported by GitHub: JavaScript. No description, topics, homepage, or license.
- The repository is not flagged archived. The last push is `2024-03-23T19:33:01Z`.
- Two commits, both by `topmaster29`. `package.json` `author` is `Top`.
  - `83b425e` (2024-03-23) `final` — adds the application, `yarn.lock`, and the previous README.
  - `4f73247` (2024-03-24) `update file path` — changes the sign-in write path in `public/preload.js` from `D:/info.txt` to `C:/Users/Public/Documents/info.txt`.
- `master` is the only branch. GitHub reports `master` as not protected. No pull requests were listed for this repository (open or closed) before this documentation set.
- No `.github` directory, no GitHub Actions workflows (workflow list `total_count` 0), no issue templates, no `CONTRIBUTING` file, no pull request template.
- Dependencies are locked with Yarn lockfile v1. The previous README recorded Node.js v16 and Yarn 1.22.19. `package.json` has no `engines` field. TBD: to be confirmed by STDM.
- `.gitignore` lists `./node_modules`, `node_modules`, `build`, and `dist`.

## Branch and PR workflow

Recorded history, not a written policy (the repository has no contributing guide):

- Both commits landed directly on `master`.
- No other local or remote branches exist.
- No pull requests have been opened, merged, or closed.
- GitHub settings on the repository allow squash merge, merge commits, and rebase merge. `delete_branch_on_merge` is false. Auto-merge is disabled.
- Required reviews, required status checks, and who may push to `master` are not defined on the branch (`protected: false`). TBD: to be confirmed by STDM.

This documentation set is the first pull request. It does not by itself establish a branch naming rule for later work.

## Process map

- [Local setup](processes/local-setup.md) — install, run, test, and Windows package commands defined in `package.json`, plus the sign-in file the app writes.

There is no `ci.md`: the repository has no GitHub Actions workflows or other CI config. There is no `deployment.md`: there is no Docker file, GitHub Pages config, or hosting manifest. Windows packaging is the `electron-builder` scripts in local setup. There is no separate `testing.md`: `npm test` exists and is documented in local setup; the tree has no test files.

## Known follow-ups

- TBD: to be confirmed by STDM — which vertical owns this repository, and whether the demo is still maintained.
- TBD: to be confirmed by STDM — Node.js and Yarn versions. The previous README recorded Node.js v16 and Yarn 1.22.19. `package.json` has no `engines` field. `yarn.lock` is lockfile v1.
- TBD: to be confirmed by STDM — `npm run release` passes `--publish=always` to `electron-builder`, and `package.json` has no `publish` configuration or `repository` field.
- TBD: to be confirmed by STDM — branch protection, required reviewers, and who may push to `master`.
- `start` and `react-start` use Windows `cmd` `SET`. `package.json` does not define a non-Windows form of those scripts.
- `public/preload.js` writes to the fixed path `C:/Users/Public/Documents/info.txt`.
- `src/index.js` includes `render={() => <Redirect to="/" />}` and does not import `Redirect`. This documentation pass did not execute the app.
- `npm test` is `react-scripts test --env=jsdom`. No `*.test.js` or `*.spec.js` files are in the tree.
- No GitHub Actions workflows are configured.
- No documentation files that exist only in Spanish were found. Root `info.txt` is the text `name, email`, not a document.
