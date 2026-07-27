import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Search, Check } from 'lucide-react';
import { GGGI_COUNTRIES, flagFromCode } from '../constants/gggiCountries';
import './CountrySelect.css';

export default function CountrySelect({ value, onChange, invalid }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef(null);
  const searchRef = useRef(null);

  const filtered = GGGI_COUNTRIES.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  // Close on outside click.
  useEffect(() => {
    function handleClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Autofocus the search box when opened.
  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => searchRef.current?.focus(), 0);
    }
  }, [open]);

  const selected = GGGI_COUNTRIES.find((c) => c.name === value);

  return (
    <div className="country-select" ref={containerRef}>
      <button
        type="button"
        className={`country-select__trigger ${invalid ? 'country-select__trigger--invalid' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {selected ? (
          <span className="country-select__selected">
            <span className="country-select__flag">{flagFromCode(selected.code)}</span>
            {selected.name}
          </span>
        ) : (
          <span className="country-select__placeholder">Find your GGGI member country</span>
        )}
        <ChevronDown size={16} className="country-select__chevron" />
      </button>

      {open && (
        <div className="country-select__panel" role="listbox">
          <div className="country-select__search">
            <Search size={15} />
            <input
              ref={searchRef}
              type="text"
              placeholder="Search countries…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="country-select__list">
            {filtered.length === 0 && (
              <div className="country-select__empty">No countries match "{query}"</div>
            )}
            {filtered.map((c) => (
              <button
                type="button"
                key={c.name}
                className="country-select__option"
                onClick={() => {
                  onChange(c.name);
                  setOpen(false);
                }}
              >
                <span className="country-select__flag">{flagFromCode(c.code)}</span>
                <span className="country-select__option-name">{c.name}</span>
                {value === c.name && <Check size={15} className="country-select__check" />}
              </button>
            ))}
          </div>

          <div className="country-select__footer">{GGGI_COUNTRIES.length} GGGI member states</div>
        </div>
      )}
    </div>
  );
}