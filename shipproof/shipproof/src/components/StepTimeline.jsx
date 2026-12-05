import Icon from './Icon.jsx';
import StatusPill from './StatusPill.jsx';

export default function StepTimeline({ steps }) {
  return (
    <ol className="timeline">
      {steps.map((s, i) => (
        <li key={s.type} className={`tl-item tl-${s.state}`}>
          <span className="tl-dot" aria-hidden="true">
            {s.state === 'done' ? <Icon name="check" size={14} /> : i + 1}
          </span>
          <div className="tl-body">
            <div className="tl-row">
              <strong>{s.type}</strong>
              <StatusPill state={s.state} />
            </div>
            <div className="tl-meta">
              <span>{s.owner}</span>
              <span className="nowrap"><Icon name="clock" size={14} /> {s.due}</span>
            </div>
            {s.proof && <p className="tl-proof">Photo proof · {s.proof}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
