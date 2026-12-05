import Icon from './Icon.jsx';

export const NAV = [
  { id: 'owner', label: 'Risk dashboard', short: 'Risk', icon: 'gauge' },
  { id: 'shipment', label: 'Shipment file', short: 'Shipment', icon: 'file' },
  { id: 'clerk', label: 'Clerk link', short: 'Clerk', icon: 'phone' },
  { id: 'carbon', label: 'Carbon Proof', short: 'Carbon', icon: 'leaf' },
];

export default function Sidebar({ route, go, lateCount }) {
  return (
    <nav className="sidebar" aria-label="Main">
      <div className="brand">
        <span className="brand-mark"><Icon name="check" size={18} /></span>
        <span>ShipProof</span>
      </div>
      <ul>
        {NAV.map((n) => (
          <li key={n.id}>
            <button
              className={`nav-btn ${route === n.id ? 'is-active' : ''}`}
              aria-current={route === n.id ? 'page' : undefined}
              onClick={() => go(n.id)}
            >
              <Icon name={n.icon} />
              <span className="nav-long">{n.label}</span>
              <span className="nav-short">{n.short}</span>
              {n.id === 'owner' && lateCount > 0 && <span className="nav-badge" aria-label={`${lateCount} late`}>{lateCount}</span>}
            </button>
          </li>
        ))}
      </ul>
      <div className="side-foot">
        <strong>Rahman Spinning Mills</strong>
        <span>Gazipur · Pilot factory</span>
      </div>
    </nav>
  );
}
