import { IconX } from '@tabler/icons-react';

export default function SideDrawer({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div className="drawer">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>{title}</h2>
          <button className="btn btn-ghost btn-sm" onClick={onClose} style={{ padding: 6 }}>
            <IconX size={18} />
          </button>
        </div>
        {children}
      </div>
    </>
  );
}
