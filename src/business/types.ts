/**
 * Profil bisnis: SEMUA yang khas satu klien ada di sini, dan hanya di sini.
 *
 * Mesinnya (alur, follow-up, antrean lead, transport) tidak menyebut nama
 * klien, produk, maupun data apa yang dikumpulkan.
 *
 * Profil punya dua lapis:
 *   - bibit di kode (src/business/<id>/profile.ts) — nilai awal;
 *   - perubahan pemilik lewat dashboard, disimpan di database (tabel
 *     profiles, satu baris per proyek), yang menimpa bibit untuk kunci-kunci
 *     di EDITABLE.
 */

export interface LeadField {
  /** Kunci di database dan di keluaran LLM, mis. "name". */
  key: string;
  /** Sebutan ke pelanggan dan judul di notifikasi, mis. "kota/alamat". */
  label: string;
  /** Petunjuk buat LLM: apa yang dihitung sebagai nilai field ini. */
  hint: string;
  /** Field ini nama orangnya — dipakai untuk menyapa di follow-up. */
  isName?: boolean;
}

/** Berkas yang diunggah lewat dashboard: foto (id "f…") atau PDF (id "d…"). */
export interface MediaFile {
  id: string;
  /** Nama file di data/<id>/media/, mis. "f1a2b3c4d.jpg" atau "d1a2b3c4d.pdf". */
  file: string;
  /** Nama asli berkasnya, untuk ditampilkan. */
  name: string;
  /** Hanya PDF: true = isi PDF ini ikut dibaca bot sebagai pengetahuan. */
  read?: boolean;
}

/** Jenis kabar yang bisa dikirim ke pemilik/staf. */
export type NotifyKind = 'lead' | 'butuh-staf' | 'wa-putus' | 'kiriman-dijeda' | 'kiriman-gagal' | 'llm' | 'bot-mati' | 'resi' | 'marketplace';
/** Ke siapa sebuah jenis kabar dikirim. */
export type Route = 'owner' | 'staff' | 'both' | 'none';

/** Orang yang dikabari bot lewat WhatsApp. */
export interface Recipient {
  name: string;
  role: 'owner' | 'staff';
  /** Nomor WhatsApp "+62…" atau "self" (nomor bot sendiri). */
  phone: string;
}

/** Marketplace tempat produk bisa dibeli; urutannya = urutan kolom dan tautan yang dikirim. */
export const MARKETS = ['tokopedia', 'shopee'] as const;
export type Market = (typeof MARKETS)[number];
export const MARKET_LABELS: Record<Market, string> = { tokopedia: 'Tokopedia', shopee: 'Shopee' };

/** Satu baris daftar produk. Yang rinci cukup ada di PDF-nya. */
export interface Product {
  name: string;
  description: string;
  /** Teks bebas, mis. "Rp 450.000". Kosong = bot tidak tahu, diserahkan ke tim. */
  price: string;
  /** Teks bebas, mis. "ada", "12 unit", "habis". Kosong = bot tidak tahu. */
  stock: string;
  /** Id foto (MediaFile) produk ini. */
  photos: string[];
  /** Id PDF (brosur/spesifikasi) yang bisa dikirim ke pelanggan, atau ''. */
  pdf: string;
  /**
   * Tautan halaman produk ini di tiap marketplace ('' = tidak ada). Bot
   * mengirimnya saat pelanggan ingin membeli, lalu tahap lead jadi "link".
   */
  links: Record<Market, string>;
}

/**
 * Satu baris di "Aturan dan pelajaran" (Cara bot bicara). Tanpa contoh: aturan
 * gaya atau perilaku dari pemilik ("pakai kalimat positif", "jangan basa-basi").
 * Dengan contoh: pelajaran dari percakapan nyata, biasanya lewat "Ajari bot" di
 * Pertanyaan masuk: arti pesan seperti itu dan yang harus dilakukan bot. Bot
 * membaca semuanya di tiap balasan; yang bercontoh juga diterapkan pada pesan
 * yang mirip.
 */
export interface Lesson {
  /** Kata-kata pemilik, mis. "Kalau pelanggan menyebut jumlah orang, itu jawaban atas pertanyaan kita soal pemakaian ruangan." */
  rule: string;
  /** Contoh nyata asalnya: pesan bot sebelumnya dan pesan pelanggan, atau ''. */
  example: string;
}

export type EmojiMode = 'off' | 'some' | 'often';
export const EMOJI_MODES: readonly EmojiMode[] = ['off', 'some', 'often'];

/** Kalimat tetap yang dikirim bot tanpa LLM; pemilik bisa mengubahnya per proyek (lihat DEFAULT_TEXTS). */
export const FIXED_TEXT_KEYS = ['handoff', 'askMissing', 'nonText', 'voiceAck', 'mediaAck', 'attachFailed', 'optOut', 'humanFollowup'] as const;
export type FixedTextKey = (typeof FIXED_TEXT_KEYS)[number];

/**
 * Bawaan kalimat tetap, suara admin yang mengurusnya sendiri (bukan "tim kami"
 * sebagai pihak lain). Penanda: {sapaan}, {merek}, {nama}, {data}, {jenis}.
 */
export const DEFAULT_TEXTS: Record<FixedTextKey, string> = {
  handoff: 'Baik {sapaan}, saya cek dulu ya. Nanti saya infokan lagi di sini 🙏🏻',
  askMissing: 'Terima kasih pesannya 🙏🏻 Supaya bisa saya bantu dengan tepat, boleh diinfokan {data}?',
  nonText: 'Mohon maaf, boleh diketik saja pertanyaannya? 🙏🏻 Biar bisa langsung saya bantu.',
  voiceAck: 'Terima kasih pesan suaranya 🙏🏻 Saya dengarkan dulu ya. Kalau berkenan, boleh juga diketik supaya bisa langsung saya bantu.',
  mediaAck: 'Terima kasih, {jenis}-nya sudah saya terima 🙏🏻 Saya cek dulu ya.',
  attachFailed: 'Mohon maaf, berkasnya belum berhasil terkirim dari sini 🙏🏻 Nanti saya kirimkan lagi ya.',
  optOut: 'Baik, kami tidak akan menghubungi lagi. Terima kasih 🙏🏻',
  humanFollowup: 'Halo {nama}, menyambung chat kita sebelumnya, apakah masih ada yang bisa kami bantu? 🙏🏻',
};

/** Label kalimat tetap di dashboard, dengan kapan kalimat itu dikirim. */
export const FIXED_TEXT_LABELS: Record<FixedTextKey, { id: string; en: string }> = {
  handoff: { id: 'Bot tidak bisa menjawab (diteruskan ke tim)', en: 'The bot cannot answer (forwarded to the team)' },
  askMissing: { id: 'Minta data yang belum ada, saat bot tidak bisa menjawab', en: 'Ask for missing data when the bot cannot answer' },
  nonText: { id: 'Pesan bukan teks (lokasi, kontak, dan sebagainya)', en: 'Non-text message (location, contact, and so on)' },
  voiceAck: { id: 'Pesan suara yang tidak bisa didengar bot', en: 'Voice note the bot cannot listen to' },
  mediaAck: { id: 'Gambar, video, atau dokumen yang tidak bisa dilihat bot', en: 'Image, video or document the bot cannot see' },
  attachFailed: { id: 'Lampiran gagal terkirim', en: 'Attachment failed to send' },
  optOut: { id: 'Pelanggan minta tidak dihubungi lagi', en: 'Customer asks not to be contacted again' },
  humanFollowup: { id: 'Pengingat setelah admin membalas dan pelanggan diam', en: 'Reminder after an admin replied and the customer went quiet' },
};

/** Satu tabel produk: baris = produk, kolom pertama = kode/modelnya. */
export interface CatalogTable {
  title: string;
  columns: string[];
  rows: string[][];
}

/** Satu kelompok produk (seri): keterangan umum + satu atau lebih tabel. */
export interface CatalogSection {
  name: string;
  /** Keterangan umum seri ini, satu kalimat per baris. */
  facts: string[];
  tables: CatalogTable[];
}

export type Intent = 'info' | 'handoff' | 'human' | 'other';

export interface EvalCase {
  q: string;
  /** Percakapan sebelumnya, terlama dulu (bawaan: pesan pertama). */
  history?: { dir: 'in' | 'out' | 'human'; text: string }[];
  /** Semua pola ini harus muncul di balasan. */
  has?: RegExp[];
  /** Tidak satu pun pola ini boleh muncul di balasan. */
  lacks?: RegExp[];
  intent?: Intent;
  fields?: Record<string, RegExp>;
  /** Pagar boleh menolak balasan dengan alasan ini: kode yang menangkapnya, jadi kasus dianggap lolos. */
  rejectedOk?: RegExp;
}

export interface Business {
  id: string;
  brand: string;
  /** Peran yang dibawakan saat membalas, mis. "admin penjualan GFAN Indonesia". */
  persona: string;
  /** Nama panggilan admin, mis. "Rina". Kosong = tanpa nama. */
  alias: string;
  /** Satu-dua kalimat: bisnis ini apa dan menjual apa. */
  about: string;
  /** Sapaan ke pelanggan: "Bapak/Ibu", "Kak", … */
  honorific: string;
  /** Pesan pertama. Harus sudah meminta semua leadFields. */
  greeting: string;
  /**
   * Pesan pertama kalau nama profil WhatsApp pelanggan tampak seperti nama
   * orang: {nama} diganti nama itu, dan cukup memastikannya — tidak menanyakan
   * nama dari awal. Kosong = selalu pakai `greeting`.
   */
  greetingKnown: string;
  /** Data yang dikumpulkan dari tiap calon pelanggan, berurutan. */
  leadFields: LeadField[];
  /**
   * Daftar produk: nama, keterangan, harga, stok, foto, PDF. Bersama
   * `catalog` dan `notes`, ini satu-satunya sumber jawaban; teks yang
   * dilihat LLM dirakit oleh knowledgeText().
   */
  products: Product[];
  /** Data teknis rinci berbentuk tabel (opsional). */
  catalog: CatalogSection[];
  /** Pengetahuan lain yang tidak berbentuk tabel: FAQ, jam buka, dst. */
  notes: string;
  /** Cara menganalisis kebutuhan pelanggan dan menyarankan produk. */
  advice: string;
  /** Hal yang TIDAK diketahui bot dan harus dioper ke manusia. */
  handoffTopics: string;
  /** Sebutan singkatnya di notifikasi lead, mis. "harga/stok". */
  handoffLabel: string;
  /** True = balasan yang menyebut harga di luar daftar produk dibuang. */
  forbidPrices: boolean;
  /** True = kode produk yang tidak ada di `knowledge` dianggap karangan. */
  guardCodes: boolean;
  /** Ujung kalimat follow-up waktu data sudah lengkap. */
  followupClosing: string;
  /** Emoji di balasan LLM: 'off' tidak pernah, 'some' kira-kira dua dari tiga balasan (bawaan), 'often' boleh tiap balasan. */
  emojiMode: EmojiMode;
  /** Emoji yang boleh dipakai bot, dipisah spasi, mis. "🙏🏻 ☺️". Kosong = bawaan. */
  emojiSet: string;
  /** Panjang balasan yang diminta ke LLM: jumlah baris pendek dan kata per baris. */
  replyLines: number;
  replyWords: number;
  /** Kalimat tetap yang diubah pemilik; kunci yang kosong memakai DEFAULT_TEXTS. */
  texts: Partial<Record<FixedTextKey, string>>;
  /** Berkas unggahan (foto dan PDF) yang dirujuk daftar produk dan logo. */
  files: MediaFile[];
  /** Id foto yang dipakai sebagai logo di dashboard, atau ''. */
  logo: string;
  /** Pertanyaan untuk memahami kebutuhan pelanggan sebelum menyarankan produk. */
  questions: string[];
  /**
   * Aturan dan pelajaran dari pemilik (lihat Lesson). Profil lama menyimpan
   * aturan gaya terpisah sebagai `styleRules`; business/index.ts meleburkannya.
   */
  lessons: Lesson[];
  /**
   * True = begitu admin manusia membalas atau mengirimi seorang pelanggan dari
   * HP, bot tidak ikut campur lagi di chat itu (tanpa batas waktu). False =
   * bot hanya diam selama HUMAN_PAUSE_HOURS, lalu aktif lagi.
   */
  stopAfterHuman: boolean;
  /**
   * True = kalau pelanggan tidak membalas pesan admin manusia, bot mengirim
   * satu pengingat sekitar FOLLOWUP_AFTER_HOURS setelah pesan admin terakhir,
   * selama tahap prospeknya masih terbuka (dihubungi, menunggu, link).
   */
  followupAfterHuman: boolean;
  /** Pemilik dan staf yang dikabari bot. */
  recipients: Recipient[];
  /** Jenis kabar -> penerimanya. Yang tidak diisi memakai rute bawaan. */
  notifyRoutes: Partial<Record<NotifyKind, Route>>;
  /** Pengaturan operasional yang menimpa bawaan .env (lihat config.TUNABLE). */
  settings: import('../config').Settings;
  /** Kapan daftar pelanggan lama terakhir diimpor (ms; 0 = belum pernah) dan jumlah pelanggan lamanya. */
  knownAt: number;
  knownCount: number;
  /** Jeda sebelum membalas, detik. Diacak di antara keduanya tiap balasan. */
  replyDelayMin: number;
  replyDelayMax: number;

  // --- hanya di kode ---
  /** Aturan tambahan khas bisnis ini untuk prompt. */
  extraRules?: string[];
  /** Pagar tambahan atas balasan LLM; alasan penolakan atau null. */
  checkReply?(reply: string, asked: string): string | null;
  /** Kalimat pengganti saat balasan LLM ditolak pagar dengan alasan ini; null = kalimat handoff biasa. */
  rejectedText?(reason: string, honorific: string): string | null;
  /** Pertanyaan untuk `npm run eval`. */
  evalCases: EvalCase[];
}

/** Kunci yang boleh diubah pemilik lewat dashboard. */
export const EDITABLE = [
  'brand', 'persona', 'alias', 'about', 'honorific', 'greeting', 'greetingKnown', 'leadFields', 'products', 'catalog', 'notes', 'questions',
  'lessons', 'advice', 'handoffTopics', 'handoffLabel', 'forbidPrices', 'guardCodes', 'followupClosing',
  'emojiMode', 'emojiSet', 'replyLines', 'replyWords', 'texts',
  'files', 'logo', 'stopAfterHuman', 'followupAfterHuman', 'knownAt', 'knownCount', 'recipients', 'notifyRoutes', 'settings', 'replyDelayMin', 'replyDelayMax',
] as const satisfies readonly (keyof Business)[];

export type Editable = Pick<Business, (typeof EDITABLE)[number]>;
