# @native-dates/polyfill

Installs `temporal-polyfill` onto `globalThis.Temporal`, an `Intl.DurationFormat` fallback onto `Intl`, and `getWeekInfo()` and `getTimeZones()` onto `Intl.Locale` only on runtimes without native support (Safari, older browsers, and Node 20–25; Node 26+ ships them all natively).

```bash
npm i @native-dates/polyfill temporal-polyfill
```

`temporal-polyfill` is a peer dependency so your app pins its version and never bundles two copies, while still letting bundlers resolve the dynamic `import('temporal-polyfill')` at build time.

```js
import '@native-dates/polyfill';
import { now } from 'native-dates';
```

The default entry uses `await import()`, so runtimes with native `Temporal` and `Intl.DurationFormat` never download either polyfill.

If another module evaluates dates at module load time or your bundler does not support top-level `await`, import the synchronous entry instead:

```js
import '@native-dates/polyfill/sync';
```
