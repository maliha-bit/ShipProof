const LABELS = { late: 'Late', risk: 'Due soon', todo: 'Upcoming', done: 'Done', ok: 'On track' };

export default function StatusPill({ state }) {
  return <span className={`pill pill-${state}`}>{LABELS[state]}</span>;
}

// Overall shipment state = worst step state.
export const shipmentState = (s) =>
  s.steps.some((x) => x.state === 'late') ? 'late'
  : s.steps.some((x) => x.state === 'risk') ? 'risk'
  : s.steps.every((x) => x.state === 'done') ? 'done' : 'ok';
