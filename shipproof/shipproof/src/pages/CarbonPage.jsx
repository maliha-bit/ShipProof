import Icon from '../components/Icon.jsx';
import StatCard from '../components/StatCard.jsx';
import Img from '../components/Img.jsx';
import { CARBON, IMAGES } from '../utils/data.js';

export default function CarbonPage({ notify }) {
  const c = CARBON;
  const total = c.sources.reduce((a, s) => a + s.kg, 0);
  const base = c.diesel.slice(0, -1).reduce((a, d) => a + d.v, 0) / (c.diesel.length - 1);
  const last = c.diesel.at(-1);
  const jump = Math.round((last.v / base - 1) * 100);
  const max = Math.max(...c.diesel.map((d) => d.v));

  const summary = `${c.po} (${c.buyer}): ${c.perKg} kg CO2e per kg of output. Total ${(total / 1000).toFixed(1)} t CO2e for ${c.output.toLocaleString('en-IN')} kg. Method: GHG Protocol, Scope 1 + 2 plus inbound trucking. Evidence: utility bills and fuel receipts.`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      notify('Evidence summary copied');
    } catch {
      notify('Copy blocked by the browser');
    }
  };

  return (
    <div className="page fade-up">
      <header className="page-head">
        <div>
          <span className="hero-kicker dark">Carbon Proof · add-on</span>
          <h1>{c.po} emits {c.perKg} kg CO2e per kg, up from {c.prev}</h1>
          <p className="muted">Diesel use jumped {jump}% this month. Estimates from bills and fuel receipts, with the method stated.</p>
        </div>
        <button className="btn btn-primary" onClick={copy}><Icon name="copy" size={18} /> Copy evidence summary</button>
      </header>

      <section className="stats">
        <StatCard label="Per kg of output" value={`${c.perKg} kg`} delta={`Last order ${c.prev} kg`} tone="warn" />
        <StatCard label="Order total" value={`${(total / 1000).toFixed(1)} t CO2e`} delta={`${c.output.toLocaleString('en-IN')} kg produced`} />
        <StatCard label="Diesel per tonne" value={`${last.v} L`} delta={`+${jump}% vs 5-month avg`} tone="danger" />
      </section>

      <div className="grid-2">
        <section className="card">
          <div className="card-head"><h2>Diesel per tonne of output</h2><span className="pill pill-late">Unusual</span></div>
          <div className="bars" role="list">
            {c.diesel.map((d) => (
              <div key={d.m} className={`bar ${d === last ? 'is-hot' : ''}`} role="listitem" aria-label={`${d.m}: ${d.v} litres per tonne`}>
                <span className="bar-val">{d.v}</span>
                <span className="bar-fill" style={{ '--h': `${(d.v / max) * 100}%` }} />
                <span className="bar-m">{d.m}</span>
              </div>
            ))}
          </div>
          <p className="muted small">Likely cause to check: grid outages in Gazipur → more generator hours.</p>
        </section>

        <section className="card">
          <div className="card-head"><h2>Where it comes from</h2></div>
          <ul className="sources">
            {c.sources.map((s) => {
              const pct = Math.round((s.kg / total) * 100);
              return (
                <li key={s.name}>
                  <div className="src-row"><strong>{s.name}</strong><span className="nowrap">{(s.kg / 1000).toFixed(1)} t · {pct}%</span></div>
                  <div className="meter"><span style={{ width: `${pct}%` }} /></div>
                  <span className="muted small">{s.note}</span>
                </li>
              );
            })}
          </ul>
          <div className="method">
            <Img src={IMAGES.factory} alt="Factory floor" className="method-img" />
            <p><strong>Method:</strong> GHG Protocol. Boundary: Scope 1 (diesel) + Scope 2 (grid) + inbound trucking. Published emission factors, fixed formulas.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
