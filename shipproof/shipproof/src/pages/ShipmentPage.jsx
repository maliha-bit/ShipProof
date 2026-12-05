import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import StepTimeline from '../components/StepTimeline.jsx';
import StatusPill, { shipmentState } from '../components/StatusPill.jsx';
import { LC_FIELDS, ESCALATION_RULES } from '../utils/data.js';
import { tk } from '../utils/format.js';

export default function ShipmentPage({ shipments, activeId, onSelect, escalations, onEscalate, notify }) {
  const s = shipments.find((x) => x.id === activeId);
  const [fields, setFields] = useState(LC_FIELDS);
  const [confirmed, setConfirmed] = useState(false);
  const [docs, setDocs] = useState(['LC-0921-26.pdf', 'Commercial invoice.pdf', 'Bill of lading.jpg']);
  const [reading, setReading] = useState(null); // file name being "OCR'd"

  const toCheck = fields.filter((f) => f.check).length;

  const edit = (key, value) => setFields((fs) => fs.map((f) => (f.key === key ? { ...f, value, check: false, conf: 100 } : f)));

  const upload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReading(file.name);
    // shortcut: simulated OCR delay; real build calls the OCR service here.
    setTimeout(() => {
      setDocs((d) => [file.name, ...d]);
      setReading(null);
      notify(`${file.name} read · fields added for review`);
    }, 1600);
    e.target.value = '';
  };

  return (
    <div className="page fade-up">
      <header className="page-head">
        <div>
          <label className="sr-only" htmlFor="ship-pick">Shipment</label>
          <select id="ship-pick" className="select" value={activeId} onChange={(e) => onSelect(e.target.value)}>
            {shipments.map((x) => <option key={x.id} value={x.id}>{x.id} · {x.buyer}</option>)}
          </select>
          <h1>{s.goods}</h1>
          <p className="muted">{s.vessel} · ETA {s.eta} · {s.bank} · {s.lc}</p>
        </div>
        <div className="head-side">
          <StatusPill state={shipmentState(s)} />
          {s.risk > 0 && <strong className="risk-amt nowrap">{tk(s.risk)} at risk</strong>}
        </div>
      </header>

      <div className="grid-2">
        <section className="card">
          <div className="card-head">
            <h2><Icon name="sparkle" size={18} /> LC fields read by AI</h2>
            {confirmed ? <span className="pill pill-done">Confirmed</span> : <span className="pill pill-risk">{toCheck} to check</span>}
          </div>
          <p className="muted small">Bangla and English OCR. Low-confidence fields are highlighted for a person to confirm.</p>
          <div className="fields">
            {fields.map((f) => (
              <label key={f.key} className={`field ${f.check ? 'needs-check' : ''}`}>
                <span className="field-label">{f.key} <em>{f.conf}%</em></span>
                <input value={f.value} disabled={confirmed} onChange={(e) => edit(f.key, e.target.value)} />
              </label>
            ))}
          </div>
          <div className="btn-row">
            <button className="btn btn-primary" disabled={confirmed} onClick={() => { setConfirmed(true); notify('LC fields confirmed · steps and deadlines created'); }}>
              <Icon name="check" size={18} /> {confirmed ? 'Confirmed' : toCheck ? `Confirm (${toCheck} unchanged)` : 'Confirm'}
            </button>
            <label className="btn btn-ghost">
              <Icon name="upload" size={18} /> Upload document
              <input type="file" accept="image/*,.pdf" className="sr-only" onChange={upload} />
            </label>
          </div>
          {reading && <p className="reading" role="status"><span className="spinner" aria-hidden="true" /> Reading {reading}…</p>}
          <ul className="doc-list">{docs.map((d) => <li key={d}><Icon name="file" size={16} /> {d}</li>)}</ul>
        </section>

        <section className="card">
          <div className="card-head">
            <h2>Steps and owners</h2>
            {s.risk > 0 && (
              <button className="btn btn-accent btn-sm" onClick={() => onEscalate(s.id)}><Icon name="send" size={16} /> Escalate</button>
            )}
          </div>
          <StepTimeline steps={s.steps} />
          {escalations.length > 0 && <ul className="esc-log">{escalations.map((l) => <li key={l}>{l}</li>)}</ul>}
          <details className="rules">
            <summary>Escalation rules</summary>
            <ul>{ESCALATION_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
          </details>
          <p className="muted small">Free storage: {s.freeDays} days · in port {s.dwell} days</p>
        </section>
      </div>
    </div>
  );
}
