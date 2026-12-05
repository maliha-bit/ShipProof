import { useState } from 'react';

// Stock photo with a drawn container-yard fallback, used when the photo can't load
// (offline, or hosts that block remote images).
export default function Img({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <YardScene className={className} label={alt} />;
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

const COLORS = ['#2563EB', '#EA580C', '#0F766E', '#B91C1C', '#1E3A8A', '#F59E0B'];

function YardScene({ className, label }) {
  const stacks = [];
  for (let col = 0; col < 9; col++) {
    const h = 2 + ((col * 7) % 4);
    for (let row = 0; row < h; row++) {
      stacks.push(
        <rect
          key={`${col}-${row}`}
          x={40 + col * 82}
          y={330 - (row + 1) * 34}
          width="76"
          height="30"
          rx="2"
          fill={COLORS[(col + row * 2) % COLORS.length]}
          opacity={0.92 - row * 0.06}
        />
      );
    }
  }
  return (
    <svg className={className} viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E3A8A" />
          <stop offset="1" stopColor="#60A5FA" />
        </linearGradient>
      </defs>
      <rect width="800" height="400" fill="url(#sky)" />
      <circle cx="660" cy="90" r="46" fill="#FDE68A" opacity=".85" />
      {/* gantry crane */}
      <path d="M600 330V120h14v210M600 120h170v12H560v-12" stroke="#0F172A" strokeWidth="6" fill="none" />
      <path d="M700 132v60" stroke="#0F172A" strokeWidth="3" />
      {stacks}
      <rect y="330" width="800" height="70" fill="#0F172A" />
      <path d="M0 352h800" stroke="#334155" strokeWidth="2" strokeDasharray="24 18" />
    </svg>
  );
}
