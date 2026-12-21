export function VenomSymbiote({ children, className = "" }) {
  return (
    <div className={`venom-symbiote-wrap ${className}`.trim()}>
      {children}
    </div>
  );
}
