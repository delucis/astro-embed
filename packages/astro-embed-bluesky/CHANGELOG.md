# @astro-community/astro-embed-bluesky

## 0.2.4

### Patch Changes

- [#558](https://github.com/delucis/astro-embed/pull/558) [`537cd5d`](https://github.com/delucis/astro-embed/commit/537cd5d7ece699518d9f003ea4bbd9261761b6df) Thanks [@renovate](https://github.com/apps/renovate)! - Updates `@atcute` ATProto and Bluesky dependencies

## 0.2.3

### Patch Changes

- [#429](https://github.com/delucis/astro-embed/pull/429) [`3b47719`](https://github.com/delucis/astro-embed/commit/3b47719851c974749a5a8688e3cadef5fb1a2488) Thanks [@renovate](https://github.com/apps/renovate)! - Update @atcute/* dependencies to latest

## 0.2.2

### Patch Changes

- [#408](https://github.com/delucis/astro-embed/pull/408) [`bfc9fa6`](https://github.com/delucis/astro-embed/commit/bfc9fa6f3884c0d82b3621b359468e8c0a5e94a8) Thanks [@renovate](https://github.com/apps/renovate)! - Updates @atcute/* dependencies to latest

## 0.2.1

### Patch Changes

- [#362](https://github.com/delucis/astro-embed/pull/362) [`876d632`](https://github.com/delucis/astro-embed/commit/876d632be860fe1b3d1af19169353305770dab96) Thanks [@delucis](https://github.com/delucis)! - Updates Bluesky client dependencies

## 0.2.0

### Minor Changes

- [#261](https://github.com/delucis/astro-embed/pull/261) [`eb53671`](https://github.com/delucis/astro-embed/commit/eb53671135c13df1c1cc56215c43ed939bbf1274) Thanks [@delucis](https://github.com/delucis)! - Reduces install size of `@astro-community/astro-embed-bluesky` by ~60%

  The `<Bluesky>` component now uses [atcute](https://github.com/mary-ext/atcute) instead of `@atproto/api` internally. Because of this, the `Post` TypeScript type has changed slightly. If you were passing Bluesky data directly to the component (instead of a post URL), it should still work, but in some circumstances you may see type errors and need to adjust things slightly. [Let us know if you run into issues upgrading](https://github.com/delucis/astro-embed/issues/new/choose).

## 0.1.6

### Patch Changes

- [#229](https://github.com/delucis/astro-embed/pull/229) [`101466c`](https://github.com/delucis/astro-embed/commit/101466c35630e2cd636f0efff2c811d77311dc00) Thanks [@delucis](https://github.com/delucis)! - Makes the package install size 440 KB (4%) smaller

- [#227](https://github.com/delucis/astro-embed/pull/227) [`a2201be`](https://github.com/delucis/astro-embed/commit/a2201be8335923af70452266b2d164c2e00b3a0d) Thanks [@delucis](https://github.com/delucis)! - Removes unnecessary `astro` peer dependency

## 0.1.5

### Patch Changes

- [#219](https://github.com/delucis/astro-embed/pull/219) [`d90ce7a`](https://github.com/delucis/astro-embed/commit/d90ce7aee92bcfafc66ae82a89a463dafed39992) Thanks [@delucis](https://github.com/delucis)! - No code changes. This release is the first published using OIDC trusted publisher configuration for improved security.

## 0.1.4

### Patch Changes

- [`3999556592b546d24fc519cc3c66a404efe2cec1`](https://github.com/delucis/astro-embed/commit/3999556592b546d24fc519cc3c66a404efe2cec1) Thanks [@delucis](https://github.com/delucis)! - Fixes a type imported without `type` annotation

## 0.1.3

### Patch Changes

- [#178](https://github.com/delucis/astro-embed/pull/178) [`8c5c7f9377121bfd91d70be94584a66d29b0a5a7`](https://github.com/delucis/astro-embed/commit/8c5c7f9377121bfd91d70be94584a66d29b0a5a7) Thanks [@IsaacRF](https://github.com/IsaacRF)! - Fixes hashtag links in Bluesky embeds

## 0.1.2

### Patch Changes

- [#174](https://github.com/delucis/astro-embed/pull/174) [`c9cc93aaf756446f5feb84f68abeef8ea4816dec`](https://github.com/delucis/astro-embed/commit/c9cc93aaf756446f5feb84f68abeef8ea4816dec) Thanks [@ascorbic](https://github.com/ascorbic)! - Allow PostView to be passed to embed

## 0.1.1

### Patch Changes

- [#169](https://github.com/delucis/astro-embed/pull/169) [`a1524686a80ca1ede97853df6ba6ba7dd8a5dfd2`](https://github.com/delucis/astro-embed/commit/a1524686a80ca1ede97853df6ba6ba7dd8a5dfd2) Thanks [@ascorbic](https://github.com/ascorbic)! - Fixes Bluesky logo and styling of links in posts

## 0.1.0

### Minor Changes

- [#167](https://github.com/delucis/astro-embed/pull/167) [`22779f0a7b48283e4c6a71f7b01641d93fdb2a6f`](https://github.com/delucis/astro-embed/commit/22779f0a7b48283e4c6a71f7b01641d93fdb2a6f) Thanks [@ascorbic](https://github.com/ascorbic)! - Adds Bluesky Post embed
