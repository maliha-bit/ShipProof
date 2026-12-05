export default function StatCard({ label, value, delta, tone = 'neutral' }) {
  return (
    <div className={`stat stat-${tone}`}>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      {delta && <span className="stat-delta">{delta}</span>}
    </div>
  );
}
