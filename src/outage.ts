/**
 * Gangguan WhatsApp: putus lebih lama dari sambung ulang biasa.
 *
 * Sambungan Baileys memang putus dan tersambung lagi beberapa kali sehari
 * (kode 428, 500, 503) dalam hitungan detik; itu bukan gangguan. Yang perlu
 * diketahui orang adalah putus yang bertahan: sesi dicabut, WhatsApp menolak
 * versi klien (405), atau server tidak bisa keluar.
 *
 *   - Setelah OUTAGE_MIN_MS tidak tersambung: warning "WhatsApp terputus"
 *     dicatat untuk dashboard saja (WhatsApp-nya sedang putus, jadi tidak bisa
 *     dikirim lewat WhatsApp).
 *   - Begitu tersambung lagi: kabar "WhatsApp tersambung lagi" dikirim lewat
 *     WhatsApp ke penerima rute "wa-putus" (bawaan: staf), dengan lama putusnya,
 *     supaya staf tahu pelanggan di rentang itu tidak dibalas bot.
 *
 * Kalau proses bot dinyalakan ulang di tengah gangguan (deploy), awal
 * gangguan diambil dari catatan dashboard proses sebelumnya.
 */

import { raiseAlert } from './alerts';
import { now } from './clock';
import { cfg, HOUR, MINUTE } from './config';
import { lastAlertAt } from './store';
import type { TransportState } from './transport/types';

/** Putus lebih lama dari ini dianggap gangguan. */
export const OUTAGE_MIN_MS = 5 * MINUTE;

let downSince: number | null = null;
let lastDetail = '';
let noticed = false;
let timer: NodeJS.Timeout | null = null;

/** Tes: lupakan gangguan yang sedang diikuti. */
export function resetOutage(): void {
  downSince = null;
  lastDetail = '';
  noticed = false;
  if (timer) clearTimeout(timer);
  timer = null;
}

/** "10:25" di zona waktu bot. */
function jam(ts: number): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: cfg.tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(ts));
}

/** "2 jam 25 menit", "7 menit". */
export function durasi(ms: number): string {
  const menit = Math.round(ms / MINUTE);
  const j = Math.floor(menit / 60);
  const m = menit % 60;
  if (j && m) return `${j} jam ${m} menit`;
  if (j) return `${j} jam`;
  return `${Math.max(m, 1)} menit`;
}

/** Keadaan sambungan berubah (dipasang app.ts lewat transport.onState). */
export function watchOutage(s: TransportState): Promise<void> {
  if (s.state === 'connected') {
    const since = downSince;
    resetOutage();
    return since === null ? Promise.resolve() : recovered(since);
  }
  // Bot dihentikan dengan sengaja (deploy, systemctl stop): bukan gangguan.
  if (s.state === 'stopped') return Promise.resolve();
  lastDetail = s.detail ?? s.state;
  if (downSince === null) {
    downSince = now();
    timer = setTimeout(() => void outageTick(), OUTAGE_MIN_MS);
    timer.unref?.();
  }
  return Promise.resolve();
}

/** Sudah OUTAGE_MIN_MS tidak tersambung: catat untuk dashboard (sekali per gangguan). */
export async function outageTick(): Promise<void> {
  if (downSince === null || noticed || now() - downSince < OUTAGE_MIN_MS) return;
  noticed = true;
  await raiseAlert(
    'wa-putus',
    `WhatsApp terputus sejak ${jam(downSince)} dan belum tersambung lagi (${lastDetail}). ` +
      'Bot tidak menerima maupun membalas pesan sampai tersambung. Kalau tidak pulih sendiri, buka Pengaturan > WhatsApp.',
    { key: 'putus', whatsapp: false }
  );
}

async function recovered(since: number): Promise<void> {
  const at = now();
  let start = since;
  let kira = '';
  // Catatan dashboard dari proses sebelumnya: gangguan sudah berjalan sebelum proses ini mulai.
  try {
    const putus = await lastAlertAt('wa-putus', 'putus');
    const pulih = await lastAlertAt('wa-putus', 'pulih');
    if (putus && putus > pulih && at - putus < 24 * HOUR && putus - OUTAGE_MIN_MS < start) {
      start = putus - OUTAGE_MIN_MS;
      kira = 'sekitar ';
    }
  } catch {
    // Database bermasalah: pakai yang diketahui proses ini.
  }
  if (at - start < OUTAGE_MIN_MS) return;
  await raiseAlert(
    'wa-putus',
    `WhatsApp tersambung lagi. Bot tadi terputus ${kira}${durasi(at - start)} (${jam(start)} sampai ${jam(at)}). ` +
      'Pelanggan yang chat selama itu tidak dibalas bot; cek percakapan terbaru di dashboard.',
    { key: 'pulih' }
  );
}
