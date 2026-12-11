# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [1.8.0](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.7.0...%40fractality%2Fhandlebars%401.8.0) (2026-12-11)

**Note:** Version bump only for package @fractality/handlebars





# [1.7.0](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.6.3...%40fractality%2Fhandlebars%401.7.0) (2026-11-24)

**Note:** Version bump only for package @fractality/handlebars





## [1.6.3](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.6.2...%40fractality%2Fhandlebars%401.6.3) (2026-11-07)

**Note:** Version bump only for package @fractality/handlebars

## [1.6.2](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.6.1...%40fractality%2Fhandlebars%401.6.2) (2026-11-03)

**Note:** Version bump only for package @fractality/handlebars

## [1.6.1](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.6.0...%40fractality%2Fhandlebars%401.6.1) (2026-10-22)

**Note:** Version bump only for package @fractality/handlebars

# [1.6.0](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.5.7...%40fractality%2Fhandlebars%401.6.0) (2026-10-22)

**Note:** Version bump only for package @fractality/handlebars

## [1.5.7](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.5.6...%40fractality%2Fhandlebars%401.5.7) (2026-10-20)

**Note:** Version bump only for package @fractality/handlebars

## [1.5.6](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.5.5...%40fractality%2Fhandlebars%401.5.6) (2026-10-09)

**Note:** Version bump only for package @fractality/handlebars

## [1.5.5](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.5.4...%40fractality%2Fhandlebars%401.5.5) (2026-09-29)

**Note:** Version bump only for package @fractality/handlebars

## [1.5.4](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.5.3...%40fractality%2Fhandlebars%401.5.4) (2026-09-17)

**Note:** Version bump only for package @fractality/handlebars

## [1.5.3](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.5.2...%40fractality%2Fhandlebars%401.5.3) (2026-09-03)

**Note:** Version bump only for package @fractality/handlebars

## [1.5.2](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.5.1...%40fractality%2Fhandlebars%401.5.2) (2026-08-26)

**Note:** Version bump only for package @fractality/handlebars

## [1.5.1](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.5.0...%40fractality%2Fhandlebars%401.5.1) (2026-08-20)

### Performance Improvements

- **handlebars:** cache entity lookups on the invokePartial path ([fee4485](https://github.com/sitepark/fractality/commit/fee448582f5a2a62e232d6c35265b2cb20881ee2)), closes [Collection#find](https://github.com/Collection/issues/find)

# [1.5.0](https://github.com/sitepark/fractality/compare/%40fractality%2Fhandlebars%401.4.3...%40fractality%2Fhandlebars%401.5.0) (2026-08-19)

### Bug Fixes

- **deps:** update dependencies ([3c598f9](https://github.com/sitepark/fractality/commit/3c598f95a148a151c97f0d3c3293ba924862155c))
- fix circular dependencies ([d57d337](https://github.com/sitepark/fractality/commit/d57d337ca03c7420101cab0192452888040a9079))
- **handlebars:** stop swallowing errors in the render helper ([2b5c182](https://github.com/sitepark/fractality/commit/2b5c1824201ff34867e390ddd6eb8c43fb9828e9))
- resolve the fractality peer through an override, not a devDependency ([753e820](https://github.com/sitepark/fractality/commit/753e82048d6cd2e9fcf6e6178f66db98e407a5b0))
- use workspace protocol for inter-package dependencies ([79b0fd6](https://github.com/sitepark/fractality/commit/79b0fd6634ec319c7f6e8dcaebd385ee2a8181a3))

### Features

- add files allowlists and exports maps to all packages ([298d693](https://github.com/sitepark/fractality/commit/298d69391c96b5a2c6751eb87653b17796d36ab9))

## 1.4.3 (2024-09-24)

**Note:** Version bump only for package @fractality/handlebars

## 1.4.2 (2024-09-20)

**Note:** Version bump only for package @fractality/handlebars

## 1.4.1 (2024-09-20)

**Note:** Version bump only for package @fractality/handlebars

# 1.4.0 (2024-09-20)

### Bug Fixes

- clone only data for mutations ([#688](https://github.com/frctl/fractal/issues/688)) ([315ba80](https://github.com/frctl/fractal/commit/315ba8010ed33a7e3314376c108b39f68c7d4435))
- do not modify parent scope when including subcomponent ([#677](https://github.com/frctl/fractal/issues/677)) ([864ad04](https://github.com/frctl/fractal/commit/864ad04faf3dfa4d2397091d991d2edb6e20d52f))
- do not modify used component context when using contextData helper ([#695](https://github.com/frctl/fractal/issues/695)) ([e6ff838](https://github.com/frctl/fractal/commit/e6ff8383b4ebc2b93d70a8a176c30c49d3581139))
- **engine:** remove stray console.log call ([ec18d75](https://github.com/frctl/fractal/commit/ec18d7581e9c18581738ca13642262a132ffa526))
- **engine:** update to remove deprecated flatten behaviour ([aa937d4](https://github.com/frctl/fractal/commit/aa937d4f9d74c3120feefc31140d69459d2d46f0))
- **handlebars:** fix handlebars render tag overwriting default context ([#648](https://github.com/frctl/fractal/issues/648)) ([035191c](https://github.com/frctl/fractal/commit/035191c7b2cd97d928143b312f428b75b1629ff6))
- **handlebars:** fix main file path ([#1060](https://github.com/frctl/fractal/issues/1060)) ([74212fb](https://github.com/frctl/fractal/commit/74212fbb2c2e757154121d5d78a2d1c2857e1cfc))
- **handlebars:** fix render tag resolving escaped component handles to context object ([#884](https://github.com/frctl/fractal/issues/884)) ([467d942](https://github.com/frctl/fractal/commit/467d942f089d81b955e4ce514d3c69bd1ce9c177))

### Features

- allow passing in of a custom handlebars instance ([d4dbd0e](https://github.com/frctl/fractal/commit/d4dbd0e7a14145b5e303665d46837f11e6715702))
- **partials:** support new handle-based import syntax ([7e0e015](https://github.com/frctl/fractal/commit/7e0e015ceb8c80ca9bc5cde530a14599f5af40f1))
- replace bluebird with native promises ([1c8daa0](https://github.com/frctl/fractal/commit/1c8daa09a70962211ce550eff9a930ee3d9a9323))

# 1.3.0 (2024-03-19)

### Bug Fixes

- clone only data for mutations ([#688](https://github.com/frctl/fractal/issues/688)) ([315ba80](https://github.com/frctl/fractal/commit/315ba8010ed33a7e3314376c108b39f68c7d4435))
- do not modify parent scope when including subcomponent ([#677](https://github.com/frctl/fractal/issues/677)) ([864ad04](https://github.com/frctl/fractal/commit/864ad04faf3dfa4d2397091d991d2edb6e20d52f))
- do not modify used component context when using contextData helper ([#695](https://github.com/frctl/fractal/issues/695)) ([e6ff838](https://github.com/frctl/fractal/commit/e6ff8383b4ebc2b93d70a8a176c30c49d3581139))
- **engine:** remove stray console.log call ([ec18d75](https://github.com/frctl/fractal/commit/ec18d7581e9c18581738ca13642262a132ffa526))
- **engine:** update to remove deprecated flatten behaviour ([aa937d4](https://github.com/frctl/fractal/commit/aa937d4f9d74c3120feefc31140d69459d2d46f0))
- **handlebars:** fix handlebars render tag overwriting default context ([#648](https://github.com/frctl/fractal/issues/648)) ([035191c](https://github.com/frctl/fractal/commit/035191c7b2cd97d928143b312f428b75b1629ff6))
- **handlebars:** fix main file path ([#1060](https://github.com/frctl/fractal/issues/1060)) ([74212fb](https://github.com/frctl/fractal/commit/74212fbb2c2e757154121d5d78a2d1c2857e1cfc))
- **handlebars:** fix render tag resolving escaped component handles to context object ([#884](https://github.com/frctl/fractal/issues/884)) ([467d942](https://github.com/frctl/fractal/commit/467d942f089d81b955e4ce514d3c69bd1ce9c177))

### Features

- allow passing in of a custom handlebars instance ([d4dbd0e](https://github.com/frctl/fractal/commit/d4dbd0e7a14145b5e303665d46837f11e6715702))
- **partials:** support new handle-based import syntax ([7e0e015](https://github.com/frctl/fractal/commit/7e0e015ceb8c80ca9bc5cde530a14599f5af40f1))
- replace bluebird with native promises ([1c8daa0](https://github.com/frctl/fractal/commit/1c8daa09a70962211ce550eff9a930ee3d9a9323))

## [1.2.15](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.14...@frctl/handlebars@1.2.15) (2022-08-17)

**Note:** Version bump only for package @frctl/handlebars

## [1.2.14](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.13...@frctl/handlebars@1.2.14) (2022-01-26)

**Note:** Version bump only for package @frctl/handlebars

## [1.2.13](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.12...@frctl/handlebars@1.2.13) (2021-07-20)

**Note:** Version bump only for package @frctl/handlebars

## [1.2.12](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.11...@frctl/handlebars@1.2.12) (2021-07-19)

**Note:** Version bump only for package @frctl/handlebars

## [1.2.11](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.10...@frctl/handlebars@1.2.11) (2021-07-12)

### Bug Fixes

- **handlebars:** fix main file path ([#1060](https://github.com/frctl/fractal/issues/1060)) ([74212fb](https://github.com/frctl/fractal/commit/74212fbb2c2e757154121d5d78a2d1c2857e1cfc))

## [1.2.10](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.9...@frctl/handlebars@1.2.10) (2021-05-20)

**Note:** Version bump only for package @frctl/handlebars

## [1.2.9](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.8...@frctl/handlebars@1.2.9) (2021-03-23)

**Note:** Version bump only for package @frctl/handlebars

## [1.2.8](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.7...@frctl/handlebars@1.2.8) (2021-03-20)

**Note:** Version bump only for package @frctl/handlebars

## [1.2.7](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.6...@frctl/handlebars@1.2.7) (2021-02-14)

### Bug Fixes

- **handlebars:** fix render tag resolving escaped component handles to context object ([#884](https://github.com/frctl/fractal/issues/884)) ([467d942](https://github.com/frctl/fractal/commit/467d942f089d81b955e4ce514d3c69bd1ce9c177))

## [1.2.6](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.5...@frctl/handlebars@1.2.6) (2021-02-07)

**Note:** Version bump only for package @frctl/handlebars

## [1.2.5](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.4...@frctl/handlebars@1.2.5) (2020-12-22)

### Bug Fixes

- do not modify used component context when using contextData helper ([#695](https://github.com/frctl/fractal/issues/695)) ([e6ff838](https://github.com/frctl/fractal/commit/e6ff8383b4ebc2b93d70a8a176c30c49d3581139))

## [1.2.4](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.3...@frctl/handlebars@1.2.4) (2020-11-13)

### Bug Fixes

- clone only data for mutations ([#688](https://github.com/frctl/fractal/issues/688)) ([315ba80](https://github.com/frctl/fractal/commit/315ba8010ed33a7e3314376c108b39f68c7d4435))

## [1.2.3](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.2...@frctl/handlebars@1.2.3) (2020-11-03)

### Bug Fixes

- do not modify parent scope when including subcomponent ([#677](https://github.com/frctl/fractal/issues/677)) ([864ad04](https://github.com/frctl/fractal/commit/864ad04faf3dfa4d2397091d991d2edb6e20d52f))

## [1.2.2](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.1...@frctl/handlebars@1.2.2) (2020-10-19)

**Note:** Version bump only for package @frctl/handlebars

## [1.2.1](https://github.com/frctl/fractal/compare/@frctl/handlebars@1.2.0...@frctl/handlebars@1.2.1) (2020-10-15)

### Bug Fixes

- **handlebars:** fix handlebars render tag overwriting default context ([#648](https://github.com/frctl/fractal/issues/648)) ([035191c](https://github.com/frctl/fractal/commit/035191c7b2cd97d928143b312f428b75b1629ff6))

## 1.2.0

### Features

- switch to use new synchronous context methods
- catch errors from render helper

### Bug Fixes

- skip arrays while merging context (#2)

### Chores

- bump lodash from 4.17.4 to 4.17.13 (#3)
- replace yarn lockfile with package-lock.json

## 1.1.5

- Convert fractal to peerDependency

## 1.1.4

- [NEW] Add support for referencing partials by path in addition to `@handle`

## 1.1.2

- [FIX] Fix issue with incorrect paths being generated using the `path` helper when used within a component rendered using the `render` helper.

## 1.0.1

- Fix `_self` variable in included templates
- Allow path helper strings to include handlebars variables
- Provide support for future changes to `_` ('special') variables setting

## 1.0.0

Initial release.
