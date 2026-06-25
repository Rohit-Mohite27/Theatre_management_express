export default function FormField({ label, error, children, required }) {
  return (
    <div>
      {label && (
        <label style={{ display: 'block', marginBottom: 6, fontSize: 13, fontWeight: 500, color: 'var(--text-muted)' }}>
          {label}{required && <span style={{ color: 'var(--accent)' }}> *</span>}
        </label>
      )}
      {children}
      {error && <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--status-cancelled)' }}>{error}</p>}
    </div>
  );
}
