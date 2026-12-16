import { useMemo, useState } from 'react';

export type CountryOption = { code: string; name: string };

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLocaleLowerCase();
}

export default function CountrySearchField({ value, onChange, options, placeholder, ariaLabel }: {
  value: string;
  onChange: (value: string) => void;
  options: CountryOption[];
  placeholder: string;
  ariaLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const matches = useMemo(() => {
    const query = normalize(value.trim());
    if (!query) return [];
    const aliases: Record<string, string[]> = {
      tr: ['turkey', 'turkiye', 'türkiye', 'turquie', 'türkei', 'turquía'],
      us: ['usa', 'united states', 'united states of america', 'america'],
      gb: ['uk', 'united kingdom', 'great britain', 'britain'],
    };
    return options.filter(option => {
      const name = normalize(option.name);
      const code = normalize(option.code);
      const aliasMatch = (aliases[option.code.toLowerCase()] || []).some(alias => normalize(alias).includes(query) || query.includes(normalize(alias)));
      return name.includes(query) || code.includes(query) || aliasMatch;
    }).slice(0, 8);
  }, [value, options]);

  return <div className="pq-country-search">
    <input
      role="combobox"
      aria-label={ariaLabel}
      aria-autocomplete="list"
      aria-expanded={open && matches.length > 0}
      aria-controls="pq-country-options"
      autoComplete="off"
      value={value}
      placeholder={placeholder}
      onFocus={() => setOpen(true)}
      onBlur={() => window.setTimeout(() => setOpen(false), 140)}
      onChange={event => { onChange(event.target.value); setOpen(true); }}
      onKeyDown={event => {
        if (event.key === 'Escape') setOpen(false);
        if (event.key === 'Enter' && matches.length === 1) { event.preventDefault(); onChange(matches[0].name); setOpen(false); }
      }}
    />
    {open && matches.length > 0 && <div className="pq-country-options" id="pq-country-options" role="listbox">
      {matches.map(option => <button
        type="button"
        role="option"
        aria-selected={normalize(value) === normalize(option.name)}
        key={option.code}
        onMouseDown={event => event.preventDefault()}
        onClick={() => { onChange(option.name); setOpen(false); }}
      ><span>{option.name}</span><small>{option.code}</small></button>)}
    </div>}
  </div>;
}
