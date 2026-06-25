import { useEffect, useState } from 'react';
import { userService } from '../services/userService';
import PageHeader from '../components/shared/PageHeader';
import DataTable from '../components/shared/DataTable';
import { formatDate, getUserName } from '../utils/format';
import { getErrorMessage } from '../services/api';

export default function UsersPage() {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    userService
      .getAll()
      .then((data) => {
        if (data === null) {
          setUnavailable(true);
        } else {
          setUsers(data);
        }
      })
      .catch((err) => {
        if (err.response?.status === 404) {
          setUnavailable(true);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'account_id', label: 'Account ID' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role', render: (row) => row.role },
    { key: 'name', label: 'Name', render: (row) => getUserName(row.user) },
    { key: 'phone_no', label: 'Phone', render: (row) => row.user?.phone_no || '—' },
    {
      key: 'is_active',
      label: 'Active',
      render: (row) => (
        <span style={{ color: row.is_active ? 'var(--accent)' : 'var(--status-cancelled)' }}>
          {row.is_active ? 'Yes' : 'No'}
        </span>
      ),
    },
    { key: 'created_at', label: 'Joined', render: (row) => formatDate(row.created_at) },
  ];

  return (
    <div>
      <PageHeader title="Users" subtitle="Customer accounts (read-only)" />

      {unavailable && (
        <div className="notice-banner">
          <strong>Admin endpoint not available.</strong> There is no <code>GET /accounts</code> route on the backend.
          User listing requires a dedicated admin endpoint to be added by the backend developer.
        </div>
      )}

      {!unavailable && (
        <DataTable
          columns={columns}
          data={users || []}
          loading={loading}
          emptyMessage="No users found"
        />
      )}
    </div>
  );
}
