import { useState } from 'react';
import Img from '../components/Img.jsx';
import Icon from '../components/Icon.jsx';
import StatCard from '../components/StatCard.jsx';
import StatusPill, { shipmentState } from '../components/StatusPill.jsx';
import { IMAGES } from '../utils/data.js';
import { tk } from '../utils/format.js';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'attention', label: 'Needs action' },
  { id: 'done', label: 'Cleared' },
];

export default function OwnerPage({ shipments, escalations, onOpen, onEscalate }) {
  const [filter, setFilter] = useState('attention');
  const atRisk = shipments.filter((s) => s.risk > 0);
  const totalRisk = atRisk.reduce((a, s) => a + s.risk, 0);
  const lateSteps = shipments.flatMap((s) => s.steps).filter((x) => x.state === 'late').length;
  const top = [...atRisk].sort((a, b) => a.hoursLeft - b.hoursLeft)[0];

  const rows = shipments.filter((s) => {
    const st = shipmentState(s);
    return filter === 'all' || (filter === 'done' ? st === 'done' : st === 'late' || st === 'risk');
  });

  return (
    <div className="page fade-up">
      <section className="hero">
        <Img src={IMAGES.port} alt="Container yard at a sea port" className="hero-img" />
        <div className="hero-shade" />
        <div className="hero-text">
          <span className="hero-kicker">This week at Chattogram</span>
          <h1>{totalRisk ? `${tk(totalRisk)} at risk across ${atRisk.length} shipments` : 'Nothing at risk right now'}</h1>
          <p>Free storage is 4 days. Every late step below has an owner, a deadline and an SMS escalation ready.</p>
        </div>
      </section>

      <section className="stats">
        <StatCard label="Money at risk" value={tk(totalRisk)} delta="Port rent + detention estimate" tone={totalRisk ? 'danger' : 'ok'} />
        <StatCard label="Late steps" value={lateSteps} delta={lateSteps ? 'Escalation due' : 'All on time'} tone={lateSteps ? 'warn' : 'ok'} />
        <StatCard label="Steps updated on time" value="86%" delta="Pilot goal 80%" tone="ok" />
        <StatCard label="Penalty days, Nov" value="3" delta="Oct: 5 · down 40%" />
      </section>

      {top && (
        <section className="priority card">
          <div className="priority-head">
            <span className="priority-icon"><Icon name="alert" /></span>
            <div>
              <h2>{top.id} · {top.hoursLeft} hours left</h2>
              <p>{top.steps.find((x) => x.state !== 'done')?.type} step is {shipmentState(top) === 'late' ? 'late' : 'due soon'} · {top.goods} for {top.buyer}</p>
            </div>
            <strong className="priority-amt nowrap">{tk(top.risk)}</strong>
          </div>
          {escalations[top.id]?.length > 0 && (
            <ul className="esc-log">{escalations[top.id].map((l) => <li key={l}>{l}</li>)}</ul>
          )}
          <div className="btn-row">
            <button className="btn btn-accent" onClick={() => onEscalate(top.id)}>
              <Icon name="send" size={18} /> {escalations[top.id]?.length ? 'Escalate to owner' : 'Escalate'}
            </button>
            <button className="btn btn-ghost" onClick={() => onOpen(top.id)}>Open file <Icon name="arrow" size={18} /></button>
          </div>
        </section>
      )}

      <section className="card">
        <div className="card-head">
          <h2>Shipments</h2>
          <div className="chips" role="group" aria-label="Filter shipments">
            {FILTERS.map((f) => (
              <button key={f.id} className={`chip ${filter === f.id ? 'is-on' : ''}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        {rows.length === 0 ? (
          <p className="empty">No shipments here. Nice.</p>
        ) : (
          <table className="table stack">
            <thead>
              <tr><th>Shipment</th><th>Buyer</th><th>Next step</th><th>Owner</th><th>ETA</th><th className="num">At risk</th><th>Status</th></tr>
            </thead>
            <tbody>
              {rows.map((s) => {
                const next = s.steps.find((x) => x.state !== 'done');
                return (
                  <tr key={s.id} onClick={() => onOpen(s.id)} className="row-link">
                    <td data-l="Shipment"><button className="link" onClick={(e) => { e.stopPropagation(); onOpen(s.id); }}>{s.id}</button></td>
                    <td data-l="Buyer">{s.buyer}</td>
                    <td data-l="Next step">{next ? `${next.type} · ${next.due}` : '—'}</td>
                    <td data-l="Owner">{next?.owner ?? '—'}</td>
                    <td data-l="ETA" className="nowrap">{s.eta}</td>
                    <td data-l="At risk" className="num nowrap">{s.risk ? tk(s.risk) : '—'}</td>
                    <td data-l="Status"><StatusPill state={shipmentState(s)} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
