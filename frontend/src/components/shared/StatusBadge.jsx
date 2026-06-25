const STATUS_STYLES = {
  confirmed: { bg: 'var(--status-confirmed)', color: 'var(--status-confirmed-text)' },
  pending: { bg: 'var(--status-pending)', color: 'var(--status-pending-text)' },
  cancelled: { bg: 'var(--status-cancelled)', color: 'var(--status-cancelled-text)' },
  upcoming: { bg: 'var(--status-upcoming)', color: 'var(--status-upcoming-text)' },
  ongoing: { bg: 'var(--status-ongoing)', color: 'var(--status-ongoing-text)' },
  completed: { bg: 'var(--status-completed)', color: 'var(--status-completed-text)' },
};

export default function StatusBadge({ status }) {
  const key = (status || '').toLowerCase();
  const style = STATUS_STYLES[key] || { bg: 'var(--bg-input)', color: 'var(--text-muted)' };

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 10px',
        borderRadius: 'var(--radius-badge)',
        fontSize: 12,
        fontWeight: 600,
        background: style.bg,
        color: style.color,
        textTransform: 'capitalize',
      }}
    >
      {status || '—'}
    </span>
  );
}
