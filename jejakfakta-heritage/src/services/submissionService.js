const STORAGE_KEY = 'jejakfakta_submissions_v1';

const DEFAULT_DEMO_SUBMISSIONS = [
  {
    id: 1,
    type: 'factcheck',
    name: 'Tim Redaksi (Contoh)',
    title: 'Klaim video penemuan harta karun kerajaan di dasar Sungai Musi',
    region: 'Sumatera Selatan',
    sourceUrl: '',
    description: 'Beredar video pendek yang mengklaim ditemukannya peti emas era kerajaan di dasar Sungai Musi tanpa keterangan sumber arkeologi.',
    status: 'Dalam Penelusuran Tim',
    createdAt: '2026-11-15T08:30:00.000Z',
    isDemo: true,
  },
  {
    id: 2,
    type: 'folklore',
    name: 'Kontributor Lokal (Contoh)',
    title: 'Versi lisan asal-usul tradisi Nyadran di lereng Merbabu',
    region: 'Jawa Tengah',
    sourceUrl: '',
    description: 'Catatan tuturan sesepuh desa mengenai makna kebersamaan dan penghormatan leluhur dalam rangkaian tradisi Nyadran menjelang Ramadan.',
    status: 'Terarsipkan di Ruang Memori',
    createdAt: '2026-11-12T10:15:00.000Z',
    isDemo: true,
  },
];

let memoryFallback = DEFAULT_DEMO_SUBMISSIONS.map((item) => ({ ...item }));

function cloneDefaults() {
  return DEFAULT_DEMO_SUBMISSIONS.map((item) => ({ ...item }));
}

function readStorage() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeStorage(items) {
  memoryFallback = items;
  if (typeof window === 'undefined' || !window.localStorage) {
    return false;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function getSubmissions() {
  const stored = readStorage();
  if (stored) {
    memoryFallback = stored;
    return stored;
  }

  const defaults = cloneDefaults();
  writeStorage(defaults);
  return defaults;
}

export function addSubmission(payload) {
  const current = getSubmissions();
  const type = payload.type === 'folklore' ? 'folklore' : 'factcheck';

  const newEntry = {
    id: Date.now(),
    type,
    name: payload.name || 'Anonim',
    title: payload.title,
    region: payload.region || 'Nusantara',
    sourceUrl: type === 'factcheck' ? payload.sourceUrl || '' : '',
    description: payload.description || '',
    status: type === 'factcheck' ? 'Menunggu Verifikasi' : 'Menunggu Kurasi Arsip',
    createdAt: new Date().toISOString(),
    isDemo: false,
  };

  const updated = [newEntry, ...current];
  writeStorage(updated);
  return updated;
}

export function deleteSubmission(id) {
  const current = getSubmissions();
  const updated = current.filter((item) => !(item.id === id && !item.isDemo));
  writeStorage(updated);
  return updated;
}

export function resetSubmissions() {
  const defaults = cloneDefaults();
  writeStorage(defaults);
  return defaults;
}
