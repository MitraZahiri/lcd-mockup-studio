// Markup of the two converter tools (image → code, code → image).
// Shared by the generated pages in tools/ and by the home page, and brought to
// life by src/seo/landing.js.

const LABELS = {
  en: {
    hex: {
      input: 'Hex bytes / C array',
      format: 'Byte format',
      width: 'Width',
      height: 'Height',
      lock: 'Auto height',
      invert: 'Invert',
      detect: 'Auto-detect size',
      clear: 'Clear',
      download: '⬇ Download PNG',
      open: 'Open in full editor →',
    },
    image: {
      drop: '📁 Click, drop or paste (Ctrl+V) an image',
      width: 'Width',
      height: 'Height',
      screen: 'Screen',
      custom: 'Custom size',
      more: 'More settings',
      keep: 'Keep proportions',
      dither: 'Style',
      threshold: 'Threshold',
      invert: 'Invert',
      format: 'Output',
      var: 'Variable name',
      copy: '📋 Copy code',
      download: '⬇ Download file',
      edit: '✏️ Edit pixels',
    },
  },
  tr: {
    hex: {
      input: 'Hex baytları / C dizisi',
      format: 'Bayt formatı',
      width: 'Genişlik',
      height: 'Yükseklik',
      lock: 'Otomatik yükseklik',
      invert: 'Ters çevir',
      detect: 'Boyutu algıla',
      clear: 'Temizle',
      download: '⬇ PNG indir',
      open: 'Tam editörde aç →',
    },
    image: {
      drop: '📁 Resim seçin, sürükleyin veya yapıştırın (Ctrl+V)',
      width: 'Genişlik',
      height: 'Yükseklik',
      screen: 'Ekran',
      custom: 'Özel boyut',
      more: 'Diğer ayarlar',
      keep: 'Oranı koru',
      dither: 'Stil',
      threshold: 'Eşik',
      invert: 'Ters çevir',
      format: 'Çıktı',
      var: 'Değişken adı',
      copy: '📋 Kodu kopyala',
      download: '⬇ Dosyayı indir',
      edit: '✏️ Pikselleri düzenle',
    },
  },
}

const HEX_FORMATS = [
  ['adafruit', 'Adafruit GFX (horizontal, MSB first)'],
  ['xbm', 'XBM / U8g2 (horizontal, LSB first)'],
  ['u8g2', 'Vertical pages (SSD1306, LSB = top)'],
  ['vertical_msb', 'Vertical, MSB first'],
  ['rgb565_be', 'RGB565 color (big-endian)'],
  ['rgb565_le', 'RGB565 color (little-endian)'],
  ['gray8', 'Grayscale (1 byte per pixel)'],
]

const IMAGE_FORMATS = [
  ['adafruit', 'Adafruit GFX drawBitmap (.h)'],
  ['xbm', 'U8g2 drawXBMP / XBM (.h)'],
  ['u8g2', 'Vertical pages / SSD1306 RAM (.h)'],
  ['micropython', 'MicroPython framebuf (.py)'],
  ['arduino_sketch', 'Complete Arduino sketch (.ino)'],
  ['rgb565', 'RGB565 color, for TFT screens (.h)'],
]

const SCREENS = [
  ['128x64', 'SSD1306 OLED · 128 × 64'],
  ['128x32', 'SSD1306 OLED · 128 × 32'],
  ['84x48', 'Nokia 5110 · 84 × 48'],
]

const COLOR_SCREENS = [
  ['128x160', 'ST7735 color TFT · 128 × 160'],
  ['240x240', 'ST7789 color TFT · 240 × 240'],
  ['240x320', 'ILI9341 color TFT · 240 × 320'],
]

const DITHERS = [
  ['threshold', 'Threshold (logos, text)'],
  ['atkinson', 'Atkinson (photos)'],
  ['floyd-steinberg', 'Floyd–Steinberg'],
  ['bayer4', 'Bayer 4×4'],
  ['bayer8', 'Bayer 8×8'],
]

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const options = (list, attrs = '') => list.map(([v, l]) => `<option value="${v}"${attrs}>${esc(l)}</option>`).join('')

function hexToolHtml(page, t) {
  return `<div class="tool" data-tool="hex"${page.format ? ` data-format="${page.format}"` : ''}${page.width ? ` data-width="${page.width}"` : ''}${page.height ? ` data-height="${page.height}"` : ''}>
  <div class="tool-grid">
    <div>
      <label for="hex-input">${t.input}</label>
      <textarea id="hex-input" data-role="input" spellcheck="false" aria-label="${t.input}"></textarea>
    </div>
    <div>
      <div class="preview-box"><canvas data-role="preview" aria-label="Decoded bitmap preview"></canvas></div>
      <div class="status" data-role="status" aria-live="polite"></div>
    </div>
  </div>
  <div class="controls">
    <label>${t.format}<select data-role="format">${options(HEX_FORMATS)}</select></label>
    <label>${t.width}<input type="number" data-role="width" min="1" max="1024"></label>
    <label>${t.height}<input type="number" data-role="height" min="1" max="1024"></label>
    <label class="inline"><input type="checkbox" data-role="lock" checked> ${t.lock}</label>
    <label class="inline"><input type="checkbox" data-role="invert"> ${t.invert}</label>
  </div>
  <div class="controls">
    <button type="button" class="btn" data-role="detect">${t.detect}</button>
    <button type="button" class="btn" data-role="clear">${t.clear}</button>
    <button type="button" class="btn" data-role="download">${t.download}</button>
    <button type="button" class="btn btn-primary" data-role="open-studio">${t.open}</button>
  </div>
</div>`
}

function imageToolHtml(page, t) {
  return `<div class="tool" data-tool="image"${page.format ? ` data-format="${page.format}"` : ''}${page.width ? ` data-width="${page.width}"` : ''}${page.height ? ` data-height="${page.height}"` : ''}>
  <label class="drop" data-role="drop">${t.drop}<input type="file" class="visually-hidden" accept="image/*" data-role="file"></label>
  <div class="controls">
    <label>${t.screen}<select data-role="screen">${options(SCREENS)}${options(COLOR_SCREENS, ' data-color')}${options([['custom', t.custom]])}</select></label>
    <label data-mono>${t.dither}<select data-role="dither">${options(DITHERS)}</select></label>
    <label>${t.format}<select data-role="format">${options(IMAGE_FORMATS)}</select></label>
    <label class="inline"><input type="checkbox" data-role="invert"> ${t.invert}</label>
  </div>
  <details class="more" data-role="more">
    <summary>${t.more}</summary>
    <div class="controls">
      <label>${t.width}<input type="number" data-role="width" min="1" max="1024"></label>
      <label>${t.height}<input type="number" data-role="height" min="1" max="1024"></label>
      <label class="inline"><input type="checkbox" data-role="keep" checked> ${t.keep}</label>
      <label data-mono>${t.threshold}<input type="range" data-role="threshold" min="1" max="254" value="128"></label>
      <label>${t.var}<input type="text" data-role="var" value="bitmap" size="12"></label>
    </div>
  </details>
  <div class="tool-grid">
    <div>
      <div class="preview-box"><canvas data-role="preview" aria-label="Preview"></canvas></div>
      <div class="status" data-role="status" aria-live="polite"></div>
    </div>
    <div>
      <textarea data-role="output" readonly spellcheck="false" aria-label="Generated code"></textarea>
      <div class="controls">
        <button type="button" class="btn btn-primary" data-role="copy" data-label="${t.copy}">${t.copy}</button>
        <button type="button" class="btn" data-role="download">${t.download}</button>
        <button type="button" class="btn" data-role="edit" data-mono>${t.edit}</button>
      </div>
    </div>
  </div>
</div>`
}

/** @param {'hex'|'image'} tool @param {{lang?: string, format?: string, width?: number, height?: number}} page */
export function toolHtml(tool, page = {}) {
  const t = LABELS[page.lang || 'en']
  return tool === 'hex' ? hexToolHtml(page, t.hex) : imageToolHtml(page, t.image)
}
