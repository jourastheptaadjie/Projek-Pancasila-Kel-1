import React from 'react';
import { STATUS_CONFIG } from '../data/heritageData';

const UNKNOWN_STATUS_CONFIG = {
  label: 'Belum Terverifikasi',
  bg: 'bg-stone-100',
  text: 'text-stone-700',
  border: 'border-stone-300',
  dot: 'bg-stone-500',
};

export default function StatusBadge({ status, size = 'sm' }) {
  const knownConfig = STATUS_CONFIG[status];
  if (!knownConfig && import.meta.env.DEV) {
    console.warn(`[StatusBadge] Status tidak dikenal: "${String(status)}"`);
  }

  const config = knownConfig || UNKNOWN_STATUS_CONFIG;
  const sizeClass = size === 'lg' ? 'px-3.5 py-1.5 text-sm' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${config.bg} ${config.text} ${config.border} ${sizeClass}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} aria-hidden="true" />
      {config.label}
    </span>
  );
}
