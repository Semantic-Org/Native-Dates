// Node 20-23 expose this data as accessors, before Intl.Locale renamed them to methods
const accessors = { getWeekInfo: 'weekInfo', getTimeZones: 'timeZones' };

export function installLocaleInfo() {
  const { prototype } = Intl.Locale;
  for (const [method, accessor] of Object.entries(accessors)) {
    if (!(method in prototype) && accessor in prototype) {
      Object.defineProperty(prototype, method, {
        value() {
          return this[accessor];
        },
        writable: true,
        enumerable: false,
        configurable: true,
      });
    }
  }
}
