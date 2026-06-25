export function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatCurrency(amount) {
  const num = Number(amount ?? 0);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(num);
}

export function isToday(dateStr) {
  const d = new Date(dateStr);
  const today = new Date();
  return (
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate()
  );
}

export function toDateInputValue(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toISOString().split('T')[0];
}

export function toDateTimeLocalValue(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

export function renderStars(rating) {
  const filled = Math.round(Number(rating) / 2);
  return '★'.repeat(filled) + '☆'.repeat(5 - filled);
}

export function getAdminName(account) {
  if (!account?.adminprofile) return 'Admin';
  const { first_name, last_name } = account.adminprofile;
  return `${first_name} ${last_name}`;
}

export function getAdminInitials(account) {
  if (!account?.adminprofile) return 'AD';
  const { first_name, last_name } = account.adminprofile;
  return `${first_name?.[0] || ''}${last_name?.[0] || ''}`.toUpperCase();
}

export function getUserName(user) {
  if (!user) return '—';
  return `${user.first_name || ''} ${user.last_name || ''}`.trim() || '—';
}

export function groupBookingsByMonth(bookings) {
  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: d.toLocaleDateString('en-US', { month: 'short' }),
      year: d.getFullYear(),
      month: d.getMonth(),
      revenue: 0,
    });
  }

  bookings.forEach((b) => {
    const d = new Date(b.booking_time);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const entry = months.find((m) => m.key === key);
    if (entry) entry.revenue += Number(b.total_amount ?? 0);
  });

  return months;
}

export function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
