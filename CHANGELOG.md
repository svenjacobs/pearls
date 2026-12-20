# Changelog

## [1.4.5](https://github.com/svenjacobs/pearls/compare/pearls-v1.4.4...pearls-v1.4.5) (2026-12-20)


### Bug Fixes

* **deploy:** add /api/status/events SSE block to rate-limiting nginx configs ([#43](https://github.com/svenjacobs/pearls/issues/43)) ([296c934](https://github.com/svenjacobs/pearls/commit/296c93417a8980d07406bce0bd00dace07931685))
* **deps:** upgrade dependencies ([#46](https://github.com/svenjacobs/pearls/issues/46)) ([3ce995a](https://github.com/svenjacobs/pearls/commit/3ce995a044f655029f59a1881dd9162cea176164))
* **deps:** upgrade dependencies and migrate to SvelteKit 3 ([#48](https://github.com/svenjacobs/pearls/issues/48)) ([0fbfc0d](https://github.com/svenjacobs/pearls/commit/0fbfc0d2384267b54e616880957bcea0d3092a79))
* **dev:** use fully qualified container image names ([#47](https://github.com/svenjacobs/pearls/issues/47)) ([fde276f](https://github.com/svenjacobs/pearls/commit/fde276f7e9d8f558c1307c638be1a5702d29031f))

## [1.4.4](https://github.com/svenjacobs/pearls/compare/pearls-v1.4.3...pearls-v1.4.4) (2026-06-16)


### Bug Fixes

* **sse:** flush initial frame on fresh connection so client sees `open` ([#41](https://github.com/svenjacobs/pearls/issues/41)) ([2c43bc1](https://github.com/svenjacobs/pearls/commit/2c43bc1cabf7e7c248319e736636bdb86f9828a3))

## [1.4.3](https://github.com/svenjacobs/pearls/compare/pearls-v1.4.2...pearls-v1.4.3) (2026-06-15)


### Bug Fixes

* **deps:** upgrade dependencies ([#38](https://github.com/svenjacobs/pearls/issues/38)) ([ae52920](https://github.com/svenjacobs/pearls/commit/ae52920db1b3dfb09de61f3b45ba6d000ca8329e))
* **sse:** harden real-time updates against slow/dropped connections ([#40](https://github.com/svenjacobs/pearls/issues/40)) ([5589ab2](https://github.com/svenjacobs/pearls/commit/5589ab224db147d6fb5d26a692e09cec004144f8))

## [1.4.2](https://github.com/svenjacobs/pearls/compare/pearls-v1.4.1...pearls-v1.4.2) (2026-06-07)


### Bug Fixes

* **deps:** upgrade dependencies ([#36](https://github.com/svenjacobs/pearls/issues/36)) ([80dafe8](https://github.com/svenjacobs/pearls/commit/80dafe808fea07c3fc5adee998a2b7115cf6ac15))

## [1.4.1](https://github.com/svenjacobs/pearls/compare/pearls-v1.4.0...pearls-v1.4.1) (2026-06-04)


### Bug Fixes

* **push:** use cross-browser base64url decode for VAPID key ([#33](https://github.com/svenjacobs/pearls/issues/33)) ([3ddcb28](https://github.com/svenjacobs/pearls/commit/3ddcb285b919bab179825f23d23925a14e574817))

## [1.4.0](https://github.com/svenjacobs/pearls/compare/pearls-v1.3.1...pearls-v1.4.0) (2026-06-04)


### Features

* **pwa:** add install prompt banner to start route ([#29](https://github.com/svenjacobs/pearls/issues/29)) ([dec1b11](https://github.com/svenjacobs/pearls/commit/dec1b11a2a6cd528b88572ba8cd0d78c8cad0c88))

## [1.3.1](https://github.com/svenjacobs/pearls/compare/pearls-v1.3.0...pearls-v1.3.1) (2026-05-31)


### Bug Fixes

* **deploy:** install curl in Compose cleanup container before starting crond ([#27](https://github.com/svenjacobs/pearls/issues/27)) ([8ee3bcc](https://github.com/svenjacobs/pearls/commit/8ee3bcca222be0eb8869e341af3405e6094cbf0d))

## [1.3.0](https://github.com/svenjacobs/pearls/compare/pearls-v1.2.1...pearls-v1.3.0) (2026-05-19)


### Features

* **ai:** prefer row with most clearable pearls within priority tier ([#23](https://github.com/svenjacobs/pearls/issues/23)) ([674e59f](https://github.com/svenjacobs/pearls/commit/674e59fabf366110d29461a71ec714f3b5c03673))


### Bug Fixes

* **demo:** use addSession to fix watch AI game 404 ([#25](https://github.com/svenjacobs/pearls/issues/25)) ([85d90b6](https://github.com/svenjacobs/pearls/commit/85d90b6ea79efb0fa5dfc07fad31cd39451b942f))

## [1.2.1](https://github.com/svenjacobs/pearls/compare/pearls-v1.2.0...pearls-v1.2.1) (2026-05-19)


### Bug Fixes

* **cleanup:** publish refresh event after deleting stale games ([#20](https://github.com/svenjacobs/pearls/issues/20)) ([b3883e3](https://github.com/svenjacobs/pearls/commit/b3883e37b60338788cee4053ffad3edaa8e8389d))

## [1.2.0](https://github.com/svenjacobs/pearls/compare/pearls-v1.1.1...pearls-v1.2.0) (2026-05-18)


### Features

* **status:** add live status page with animated stats ([#18](https://github.com/svenjacobs/pearls/issues/18)) ([c5f2318](https://github.com/svenjacobs/pearls/commit/c5f231847f2a4588402d5f2d228d3fe4f4edbd23))

## [1.1.1](https://github.com/svenjacobs/pearls/compare/pearls-v1.1.0...pearls-v1.1.1) (2026-05-18)


### Bug Fixes

* **game:** navigate to / on leave, extract leaveGameSession helper ([#16](https://github.com/svenjacobs/pearls/issues/16)) ([0e3f2d4](https://github.com/svenjacobs/pearls/commit/0e3f2d41ac3da42d2b6dcc115da81e858c8b2066))

## [1.1.0](https://github.com/svenjacobs/pearls/compare/pearls-v1.0.1...pearls-v1.1.0) (2026-05-18)


### Features

* introduce max player name length limit ([#9](https://github.com/svenjacobs/pearls/issues/9)) ([c93f94e](https://github.com/svenjacobs/pearls/commit/c93f94e9345ad7e0fd8b432eb6a3253a2cc1c90f))


### Bug Fixes

* **push:** enforce https-only push subscription endpoints ([#12](https://github.com/svenjacobs/pearls/issues/12)) ([9c27497](https://github.com/svenjacobs/pearls/commit/9c274971562edc4f00595d1b6cf4d4042f3a69d9))

## [1.0.1](https://github.com/svenjacobs/pearls/compare/pearls-v1.0.0...pearls-v1.0.1) (2026-05-17)


### Bug Fixes

* **ci:** guard deploy on release commit message instead of bot author ([#3](https://github.com/svenjacobs/pearls/issues/3)) ([49ed32a](https://github.com/svenjacobs/pearls/commit/49ed32abde76d3c4d8f83c8be2ccf67da2bf41b0))
* **ci:** quote if expression to fix YAML syntax ([#5](https://github.com/svenjacobs/pearls/issues/5)) ([db824fa](https://github.com/svenjacobs/pearls/commit/db824faa8b5d83c98327d1316149233ac6f74fec))

## 1.0.0 (2026-05-17)


### Features

* initial commit ([4b0bce2](https://github.com/svenjacobs/pearls/commit/4b0bce20b79dcd5a9d9b96bb0920e91392c6e145))
