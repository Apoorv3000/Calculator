import React from 'react';

export default function SelectField({
  label,
  value,
  onChange,
  options,
  className = ''
}) {
  return (
    <div className={className}>
      <label className="block text-sm text-gray-600 mb-2">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border px-4 py-3 text-gray-800 outline-none focus:ring-2 focus:ring-indigo-300"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
