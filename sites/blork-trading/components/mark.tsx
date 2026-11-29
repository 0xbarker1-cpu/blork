export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M5 23.5h22L21.2 8.5h-10.4L5 23.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M5 23.5h22" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
