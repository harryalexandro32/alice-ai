/**
 * Pengenal emoji di teks. Tanpa impor apa pun, supaya bisa dipakai di mana
 * saja (texts.ts, pemeriksaan masukan dashboard) tanpa impor melingkar.
 */

/**
 * Satu emoji utuh: karakter yang memang tampil sebagai emoji, atau simbol yang
 * diberi penanda tampilan emoji (FE0F, mis. "☺️" dan "❤️"); termasuk warna
 * kulit, gabungan ZWJ, dan bendera (dua huruf regional). Sengaja tidak
 * menangkap © ® ™ ★ ✓, tanda panah, dan "☺" tanpa FE0F, yang bisa muncul di
 * nama produk atau teks biasa. Tanda panah (➡️ ↔️), centang (✔️ ✖️), © ® ™
 * tetap bukan emoji walau ditulis dengan FE0F oleh keyboard atau LLM
 * ("Jakarta ➡️ Bandung", "✔️ Ready stok"), jadi dibiarkan utuh di teks.
 */
const TEXT_SYMBOL = '[\\u{00A9}\\u{00AE}\\u{2122}\\u{2190}-\\u{21FF}\\u{27A1}\\u{2934}\\u{2935}\\u{2B05}-\\u{2B07}\\u{2713}\\u{2714}\\u{2716}]';
export const EMOJI_SRC =
  `(?:[\\u{1F1E6}-\\u{1F1FF}]{2}|\\p{Emoji_Presentation}|(?!${TEXT_SYMBOL})\\p{Extended_Pictographic}\\u{FE0F})[\\u{FE0F}\\u{1F3FB}-\\u{1F3FF}]*` +
  '(?:\\u{200D}\\p{Extended_Pictographic}[\\u{FE0F}\\u{1F3FB}-\\u{1F3FF}]*)*';
export const EMOJI = new RegExp(EMOJI_SRC, 'u');
/** Rangkaian emoji, boleh berselang spasi ("🙏 😊"), beserta spasi di kiri-kanannya. */
export const EMOJI_RUN = new RegExp(`[ \\t]*(?:${EMOJI_SRC})(?:[ \\t]*(?:${EMOJI_SRC}))*[ \\t]*`, 'gu');
export const FIRST_OF_RUN = new RegExp(`^([ \\t]*(?:${EMOJI_SRC}))(?:[ \\t]*(?:${EMOJI_SRC}))*`, 'u');

export const hasEmoji = (text: string | null | undefined): boolean => EMOJI.test(text ?? '');

/** Teks tanpa emoji sama sekali, mis. "halo 🙏🏻" -> "halo ". Untuk mengenali isi pesan. */
export const withoutEmoji = (text: string): string => text.replace(new RegExp(EMOJI_SRC, 'gu'), '');

/** Semua emoji utuh di teks, urut kemunculan, mis. "🙏🏻 ☺️" -> ["🙏🏻", "☺️"]. */
export const emojiList = (text: string): string[] => [...text.matchAll(new RegExp(EMOJI_SRC, 'gu'))].map((m) => m[0]);
