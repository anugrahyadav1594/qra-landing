/** Compact company monogram: QRA denotes Quantrelic Analytics. */
export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 44 44" role="img" aria-label="Quantrelic Analytics mark" fill="none">
      <rect x="1" y="1" width="42" height="42" rx="13" stroke="#6FE3F0" strokeOpacity=".5" />
      <circle cx="21" cy="21" r="11.5" stroke="#8FA3FF" strokeWidth="2.2" />
      <path d="m28.8 28.8 5.3 5.3" stroke="#6FE3F0" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="21" cy="21" r="3" fill="#6FE3F0" fillOpacity=".8" />
    </svg>
  );
}
