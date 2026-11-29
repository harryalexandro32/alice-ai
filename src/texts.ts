/**
 * Kalimat tetap mesin. Tidak ada nama klien di sini: merek, sapaan, dan nama
 * field semuanya dibaca dari profil bisnis saat dipakai (profil bisa berubah
 * lewat dashboard). Salam pembuka sepenuhnya milik profil — Business.greeting.
 */

import { biz } from './business';
import { DEFAULT_TEXTS, type EmojiMode, type FixedTextKey, type LeadField } from './business/types';
import { EMOJI, EMOJI_RUN, emojiList, FIRST_OF_RUN, hasEmoji, withoutEmoji } from './emoji';

export { hasEmoji, withoutEmoji };

/**
 * Buang tanda pisah panjang (— dan –) dari teks yang dikirim bot.
 *
 * Tanda itu jarang diketik orang di WhatsApp dan membuat balasan terasa
 * buatan mesin. Di antara angka ia menjadi tanda hubung biasa ("23–25" ->
 * "23-25"); di tempat lain menjadi koma. Dipasang di semua jalan keluar, jadi
 * berlaku juga untuk teks yang ditulis pemilik di dashboard.
 */
export function noDash(text: string): string {
  return text
    .replace(/(\d)[ \t]*[\u2013\u2014][ \t]*(\d)/g, '$1-$2')
    .replace(/[ \t]*\u2014[ \t]*/g, ', ')
    .replace(/[ \t]+\u2013[ \t]+/g, ', ')
    .replace(/\u2013/g, '-')
    .replace(/^[ \t]*,[ \t]*/gm, '')
    .replace(/,[ \t]*$/gm, '')
    .replace(/,[ \t]*([,.!?:;])/g, '$1');
}

/** Emoji ramah bawaan: tangan terkatup (terima kasih, maaf, minta tolong) dan senyum. */
export const PRAY = '🙏🏻';
export const SMILE = '☺️';
export const DEFAULT_EMOJI_SET = `${PRAY} ${SMILE}`;

/** Nilai profil, atau cadangannya kalau belum ada proyek yang dilayani (tes satuan, alat bantu). */
function fromProfile<T>(get: () => T | undefined, fallback: T): T {
  try {
    return get() ?? fallback;
  } catch {
    return fallback;
  }
}

/** Kebijakan emoji proyek ini: 'off' tidak pernah, 'some' kira-kira dua dari tiga balasan, 'often' boleh tiap balasan. */
export const emojiMode = (): EmojiMode => fromProfile(() => biz.emojiMode, 'some');

/** Emoji yang boleh dipakai bot menurut profil; bawaan 🙏🏻 dan ☺️. */
export function allowedEmoji(): string[] {
  const list = emojiList(fromProfile(() => biz.emojiSet, ''));
  return list.length ? list : [PRAY, SMILE];
}

/**
 * Kalimat tetap proyek ini: tulisan pemilik di dashboard, atau bawaannya.
 * Penanda yang diganti: {sapaan} sapaan profil, {merek} nama bisnis, {nama}
 * nama pelanggan (atau sapaan kalau belum tahu), {data} daftar data yang
 * diminta, {jenis} jenis kiriman (gambar, video, dokumen).
 */
export function fixedText(key: FixedTextKey, vars: Partial<Record<'nama' | 'data' | 'jenis', string | null>> = {}): string {
  const own = fromProfile(() => biz.texts?.[key], '').trim();
  const honorific = fromProfile(() => biz.honorific, '');
  const brand = fromProfile(() => biz.brand, '');
  return (own || DEFAULT_TEXTS[key])
    .replace(/\{sapaan\}/g, honorific)
    .replace(/\{merek\}/g, brand)
    .replace(/\{nama\}/g, vars.nama || honorific)
    .replace(/\{data\}/g, vars.data ?? '')
    .replace(/\{jenis\}/g, vars.jenis ?? '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

/**
 * Dua kalimat tetap dianggap sama kalau isinya sama tanpa emoji dan spasi
 * berlebih. Kalimat lama yang tersimpan (mis. dengan 🙏 polos) tetap dikenali
 * setelah emojinya berganti, jadi tidak terkirim ulang.
 */
export function sameText(a: string | null | undefined, b: string | null | undefined): boolean {
  if (a == null || b == null) return false;
  const bare = (t: string): string => withoutEmoji(t).replace(/\s+/g, ' ').trim();
  return bare(a) === bare(b);
}

/** Sapaan yang ditulis dengan huruf besar di tengah kalimat ("Siap 🙏🏻 Pak"). */
const HONORIFICS = new Set(['Pak', 'Bu', 'Bapak', 'Ibu', 'Kak', 'Kakak', 'Mas', 'Mbak', 'Gan', 'Bos', 'Om', 'Tante', 'Bang', 'Sis']);

/** Sapaan profil ("Bapak/Ibu" -> "Bapak"); kosong kalau belum ada proyek. */
function ownHonorific(): string {
  try {
    const w = biz.honorific.match(/^\p{L}+/u)?.[0] ?? '';
    return w.charAt(0).toUpperCase() + w.slice(1);
  } catch {
    return '';
  }
}

/**
 * Kata berhuruf besar sesudah emoji yang bukan awal kalimat baru: sapaan
 * ("Pak", sapaan profil), kode/merek berhuruf kapital semua ("GFAN",
 * "GFAF-40A"), atau nama yang langsung diikuti koma ("Siap 🙏🏻 Budi, kami cek").
 */
function keepsSentence(after: string): boolean {
  if (/^\p{Lu}\p{Ll}+,/u.test(after)) return true;
  const word = after.match(/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/u)?.[0] ?? '';
  if (HONORIFICS.has(word)) return true;
  if (!/\p{Ll}/u.test(word) && word.replace(/-/g, '').length >= 2) return true;
  return word !== '' && word === ownHonorific();
}

/**
 * Buang rangkaian emoji dari balasan, kecuali `keep` rangkaian pertama (yang
 * juga dipangkas ke satu emoji). Emoji yang dipakai sebagai akhir kalimat
 * ("Terima kasih 🙏 Kami cek dulu") diganti titik, supaya kalimatnya tidak
 * menyambung; sebelum sapaan atau kode produk ("Siap 🙏🏻 Pak") cukup spasi, dan
 * sebelum tanda baca ("ya 🙏🏻, nanti") tidak diganti apa pun.
 */
function dropEmoji(text: string, keep: number): string {
  let seen = 0;
  let out = '';
  let last = 0;
  for (const m of text.matchAll(EMOJI_RUN)) {
    const run = m[0];
    const at = m.index ?? 0;
    out += text.slice(last, at);
    last = at + run.length;
    // Rangkaian yang dipertahankan pun dipangkas ke emoji pertamanya ("🙏🏻😊" -> "🙏🏻").
    if (seen++ < keep) {
      out += run.replace(FIRST_OF_RUN, '$1');
      continue;
    }
    // Yang sebelumnya dilihat dari hasil yang sudah jadi, bukan dari teks asli.
    const after = text.slice(last);
    const midLine = out !== '' && !out.endsWith('\n') && after !== '' && !after.startsWith('\n');
    if (!midLine || /^[,.!?:;)]/.test(after) || out.endsWith('(')) continue;
    out += /[\p{L}\p{N}]$/u.test(out) && /^\p{Lu}/u.test(after) && !keepsSentence(after) ? '. ' : ' ';
  }
  out += text.slice(last);
  if (out === text) return text;
  // Rapikan sisa spasi: satu spasi di dalam baris, tanpa spasi di ujung baris,
  // paling banyak satu baris kosong di antara paragraf.
  return out
    .replace(/(\S)[ \t]{2,}/g, '$1 ')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Paling banyak satu emoji per balasan: yang pertama yang dipertahankan. */
export const oneEmoji = (text: string): string => dropEmoji(text, 1);

/**
 * Emoji di balasan LLM, supaya tidak muncul di setiap pesan: kalau dua pesan
 * bot terakhir (`recentOuts`, terbaru di akhir) sama-sama memakai emoji,
 * balasan ini tanpa emoji; kalau tidak, paling banyak satu. Jadi kira-kira
 * dua dari tiga balasan membawa emoji. Balasan
 * yang isinya hanya emoji ("🙏🏻") tetap dikirim dengan satu emoji, supaya
 * tidak menjadi balasan kosong yang diserahkan ke tim.
 */
export function paceEmoji(reply: string, recentOuts: readonly (string | null | undefined)[]): string {
  const mode = emojiMode();
  if (mode === 'often') return oneEmoji(reply);
  const last = recentOuts.slice(-2);
  if (mode === 'some' && (last.length < 2 || !last.every(hasEmoji))) return oneEmoji(reply);
  const bare = dropEmoji(reply, 0);
  return bare.trim() ? bare : oneEmoji(reply);
}

/**
 * Follow-up tulisan LLM selalu ditutup dengan tepat satu emoji: emoji pertama
 * yang ditulis LLM, atau 🙏🏻. Emoji lain di tengah teks dibuang.
 */
export function followupEmoji(text: string): string {
  const body = dropEmoji(text, 0).trimEnd();
  if (emojiMode() === 'off') return body || text.trim();
  const close = text.match(EMOJI)?.[0] ?? allowedEmoji()[0] ?? PRAY;
  return body ? `${body} ${close}` : close;
}

/** Jawaban tetap untuk pelanggan yang minta tidak dihubungi lagi; pesan terakhir bot ke nomor itu. */
export const optOutAck = (): string => fixedText('optOut');

/** Pelanggan mengirim sesuatu yang bukan teks dan bukan media yang dikenali. */
export const nonText = (): string => fixedText('nonText');

/** Pelanggan mengirim sesuatu yang tidak bisa dilihat/didengar bot. */
export function mediaAck(kind: string): string {
  return kind === 'suara' ? fixedText('voiceAck') : fixedText('mediaAck', { jenis: kind });
}

/** Lampiran gagal terkirim: bot tidak diam-diam mengingkari janjinya. */
export const attachFailedText = (): string => fixedText('attachFailed');

/** Suara admin yang mengurusnya sendiri, bukan "tim kami" sebagai pihak lain (itu membuka bahwa ini bot). */
export const handoffText = (): string => fixedText('handoff');

export function listFields(missing: LeadField[]): string {
  const parts = missing.map((f) => f.label);
  if (parts.length <= 1) return parts.join('');
  return `${parts.slice(0, -1).join(', ')} dan ${parts[parts.length - 1]}`;
}

/** Dipakai waktu LLM tidak bisa menjawab tapi data lead masih kurang. */
export function askMissing(missing: LeadField[]): string {
  return fixedText('askMissing', { data: listFields(missing) });
}

export function followupText(name: string | null, missing: LeadField[]): string {
  const hi = name ? `Halo ${name}` : 'Halo';
  const open = `${hi}, kami dari ${biz.brand} ${allowedEmoji()[0]} Menyambung chat sebelumnya, `;
  return missing.length
    ? `${open}supaya bisa kami bantu dengan tepat, boleh diinfokan ${listFields(missing)}?`
    : `${open}${biz.followupClosing}`;
}

/** Pengingat setelah admin manusia membalas dan pelanggan diam: kalimat tetap. */
export function humanFollowupText(name: string | null): string {
  return fixedText('humanFollowup', { nama: name });
}
