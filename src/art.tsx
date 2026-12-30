export function Seal() {
  return (
    <svg viewBox="0 0 60 48" aria-hidden="true" fill="currentColor">
      <circle cx="32" cy="18" r="16" fill="var(--accent)" />
      <path d="M1 36l19-16 10 8 10-12 18 15v8L40 24 31 35l-11-8L1 43zM9 44l12-12 10 9 10-12 16 15Z" />
    </svg>
  );
}

export function HebronTitle({ book }: { book: string }) {
  return (
    <span className="hebron-title">
      {book === "דבר חברון" ? (
        <>
          <b>דב</b>ר חברון
        </>
      ) : (
        book
      )}
    </span>
  );
}
