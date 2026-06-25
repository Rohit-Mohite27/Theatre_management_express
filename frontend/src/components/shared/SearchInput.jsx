import { useState, useEffect, useMemo } from 'react';
import { IconSearch } from '@tabler/icons-react';
import { debounce } from '../../utils/format';

export default function SearchInput({ placeholder = 'Search...', onSearch, value: controlledValue }) {
  const [value, setValue] = useState(controlledValue || '');

  const debouncedSearch = useMemo(
    () => debounce((v) => onSearch?.(v), 300),
    [onSearch]
  );

  useEffect(() => {
    debouncedSearch(value);
  }, [value, debouncedSearch]);

  return (
    <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
      <IconSearch
        size={16}
        style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
      />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ paddingLeft: 40, borderRadius: 20, background: 'var(--bg-input)' }}
      />
    </div>
  );
}
