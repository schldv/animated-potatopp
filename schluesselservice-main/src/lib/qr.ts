import QRCode from 'qrcode';

const cache = new Map<string, Promise<string>>();

/**
 * QR-Code als SVG-Text, beim Build erzeugt (kein externer Dienst).
 * Pro Inhalt nur einmal gerechnet — der Footer steht auf allen Seiten.
 */
export function qrSvg(content: string) {
  if (!cache.has(content)) {
    cache.set(content, QRCode.toString(content, {
      type: 'svg',
      margin: 0,
      errorCorrectionLevel: 'M',
      color: { dark: '#0e1116', light: '#0000' },
    }));
  }
  return cache.get(content)!;
}
