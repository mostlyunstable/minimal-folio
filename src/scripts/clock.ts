// Live clock for where I am, plus how far ahead or behind the visitor that is.
// Markup: an element with data-clock data-tz="Asia/Kolkata", holding [data-now] and [data-diff].

// Minutes between UTC and a time zone at a given moment.
const offset = (d: Date, zone?: string) => {
  const local = new Date(d.toLocaleString('en-US', zone ? { timeZone: zone } : undefined));
  const utc = new Date(d.toLocaleString('en-US', { timeZone: 'UTC' }));
  return Math.round((local.getTime() - utc.getTime()) / 60000);
};

export function startClocks() {
  const clocks = [...document.querySelectorAll<HTMLElement>('[data-clock]')];
  if (!clocks.length) return;

  const tick = () => {
    const d = new Date();
    for (const el of clocks) {
      const tz = el.dataset.tz!;
      const fmt = new Intl.DateTimeFormat('en-IN', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true });
      el.querySelector('[data-now]')!.textContent = fmt.format(d).toUpperCase();
      const diffEl = el.querySelector('[data-diff]');
      if (!diffEl) continue;
      const mins = offset(d, tz) - offset(d);
      if (mins === 0) {
        diffEl.textContent = 'same time as you';
      } else {
        const h = Math.floor(Math.abs(mins) / 60);
        const m = Math.abs(mins) % 60;
        diffEl.textContent = `${h ? `${h}h` : ''}${h && m ? ' ' : ''}${m ? `${m}m` : ''} ${mins > 0 ? 'ahead of' : 'behind'} you`;
      }
    }
  };
  tick();
  // Line up with the start of each minute.
  setTimeout(() => {
    tick();
    setInterval(tick, 60_000);
  }, 60_000 - (Date.now() % 60_000));
}
