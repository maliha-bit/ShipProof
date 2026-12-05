// Bangladeshi digit grouping: 142000 -> "Tk 1,42,000"
export const tk = (n) => 'Tk ' + Math.round(n).toLocaleString('en-IN');

export const nowTime = () =>
  new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

// Self-check (runs once in dev)
if (import.meta.env?.DEV) {
  console.assert(tk(142000) === 'Tk 1,42,000', 'tk() grouping broken');
}
