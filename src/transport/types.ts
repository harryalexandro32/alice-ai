/**
 * Yang harus bisa dilakukan sebuah jalur WhatsApp. Baileys dan Cloud API
 * sama-sama memenuhi ini; alur percakapan tidak tahu bedanya.
 */

/** Isi pesan yang bukan teks. Bot tidak bisa melihat/mendengarnya; staf yang bisa. */
export type MediaKind = 'foto' | 'video' | 'suara' | 'dokumen' | 'stiker' | 'lokasi' | 'kontak';

/** Pesan yang dikutip pelanggan saat membalas (fitur "balas" WhatsApp). */
export interface Quote {
  /** Teks, keterangan, atau nama berkas pesan yang dikutip; '' kalau tidak ada (mis. stiker). */
  text: string;
  /** Pengirim pesan yang dikutip: kita (bot atau admin), pelanggan sendiri, atau tidak diketahui. */
  by: 'us' | 'customer' | null;
  /** Pesan yang dikutip membawa foto, PDF, dsb. */
  media?: MediaKind;
}

export interface TransportInbound {
  /** "+62…", atau "lid:…" kalau nomornya tidak diberikan. */
  phone: string;
  /** Alamat balasan (JID di Baileys, nomor di Cloud API). */
  address: string;
  /** Null = bukan teks. Untuk foto/video/dokumen: keterangannya, kalau ada. */
  text: string | null;
  /** Nama profil WhatsApp pengirim, kalau ia mengisinya dan membagikannya. */
  profileName?: string;
  /** Diisi kalau pesannya membawa foto, suara, dan sejenisnya. */
  media?: MediaKind;
  /** Pesan yang dikutip (pelanggan membalas pesan tertentu), kalau ada. */
  quote?: Quote;
  /** Untuk foto dan pesan suara: unduh isinya (baru dipanggil kalau memang akan dipakai). */
  fetchMedia?: () => Promise<{ data: Buffer; mime: string } | null>;
  waId: string | null;
}

export interface TransportHandlers {
  onInbound(m: TransportInbound): void;
  /** Pemilik nomor membalas sendiri dari aplikasi WhatsApp. */
  onHumanReply(m: { address: string; text: string }): void;
}

export interface SendOptions {
  /** Notifikasi ke sales, bukan balasan ke pelanggan (boleh memakai template). */
  notify?: boolean;
  /** Path file foto atau PDF. Kalau ada, teksnya menjadi keterangannya. */
  image?: string;
  /** Nama berkas yang dilihat penerima (untuk PDF). */
  fileName?: string;
  /**
   * Berapa lama pemanggil sudah menunggu dengan irama manusia (ms). Jeda
   * pengaman di transport hanya menunggu sisanya: yang dipakai yang terbesar,
   * tidak dijumlahkan.
   */
  pacedMs?: number;
}

/** Keadaan sambungan WhatsApp, dilaporkan ke dashboard lewat detak jantung bot. */
export interface TransportState {
  state: 'starting' | 'qr' | 'pairing' | 'connected' | 'disconnected' | 'logged_out' | 'conflict' | 'stopped';
  /** Isi QR mentah (state 'qr'). */
  qr?: string;
  /** Kode pairing 8 huruf (state 'pairing'). */
  pairingCode?: string;
  /** Nomor bot sendiri, "+62…" (state 'connected'). */
  selfPhone?: string;
  /** Alasan / keterangan untuk ditampilkan. */
  detail?: string;
}

export interface Transport {
  name: string;
  start(handlers: TransportHandlers): Promise<void>;
  /** `address` kosong = turunkan dari `phone`. */
  send(to: { phone: string; address: string }, text: string, opts?: SendOptions): Promise<void>;
  /** Tampilkan "sedang mengetik…" ke lawan bicara sekarang, kalau jalurnya bisa. */
  typing?(to: { phone: string; address: string }): Promise<void>;
  /** Hapus "sedang mengetik…" (berhenti sebentar, atau tepat sebelum pesannya keluar). */
  typingStop?(to: { phone: string; address: string }): Promise<void>;
  /** Nomor bot sendiri ("+62…"), atau null kalau belum diketahui. */
  selfPhone(): string | null;
  /**
   * Bisakah mengirim pesan ke nomor sendiri? Baileys bisa (chat "pesan ke diri
   * sendiri"); Cloud API tidak — sebuah nomor bisnis tidak bisa mengirimi
   * dirinya lewat API.
   */
  canMessageSelf: boolean;
  /** Dengarkan perubahan keadaan sambungan (langsung dipanggil sekali dengan keadaan sekarang). */
  /** Pasang pendengar keadaan sambungan (boleh lebih dari satu). */
  onState?(cb: (s: TransportState) => void): void;
  /** Minta kode pairing untuk menautkan nomor ini (hanya angka) tanpa memindai QR. */
  requestPairingCode?(number: string): Promise<string>;
  /** Putuskan sesi WhatsApp yang sekarang, hapus kredensialnya, dan mulai menautkan dari awal. */
  relink?(): Promise<void>;
}
