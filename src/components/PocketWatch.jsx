// The hypnotist's pocket watch, swinging on its chain from the top edge.
export default function PocketWatch({ paused }) {
  return (
    <div className={`watch ${paused ? 'watch--paused' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 120 420" width="120" height="420">
        {/* chain */}
        <g stroke="#a3a3a0" strokeWidth="3" fill="none">
          {Array.from({ length: 13 }, (_, i) => (
            <ellipse key={i} cx="60" cy={12 + i * 22} rx="5" ry="10" opacity={0.55 + (i % 2) * 0.3} />
          ))}
        </g>
        {/* bow and crown */}
        <circle cx="60" cy="300" r="10" fill="none" stroke="var(--tz-white)" strokeWidth="5" />
        <rect x="52" y="306" width="16" height="12" rx="3" fill="var(--tz-white)" />
        {/* case */}
        <circle cx="60" cy="362" r="46" fill="var(--tz-white)" />
        <circle cx="60" cy="362" r="38" fill="var(--tz-black)" />
        {/* dial ticks */}
        <g stroke="var(--tz-white)" strokeWidth="2.5" strokeLinecap="round">
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const r1 = i % 3 === 0 ? 26 : 30;
            return (
              <line
                key={i}
                x1={60 + Math.cos(a) * r1}
                y1={362 + Math.sin(a) * r1}
                x2={60 + Math.cos(a) * 34}
                y2={362 + Math.sin(a) * 34}
              />
            );
          })}
        </g>
        {/* hands: always ten past "hire o'clock" */}
        <g stroke="var(--tz-white)" strokeLinecap="round">
          <line x1="60" y1="362" x2="60" y2="337" strokeWidth="4" />
          <line x1="60" y1="362" x2="78" y2="356" strokeWidth="3" />
        </g>
        <circle cx="60" cy="362" r="4" fill="var(--tz-white)" />
      </svg>
    </div>
  );
}
