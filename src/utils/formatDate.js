const NAMA_BULAN = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

/**
 * Memformat tanggal ISO (YYYY-MM-DD) menjadi format Indonesia, mis. "14 November 2026".
 * Parsing dilakukan secara manual agar aman dari pergeseran zona waktu.
 */
export function formatTanggalIndonesia(isoDate) {
  if (typeof isoDate !== 'string') return '';
  const trimmed = isoDate.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return trimmed;

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);

  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) {
    return trimmed;
  }

  return `${day} ${NAMA_BULAN[monthIndex]} ${year}`;
}
