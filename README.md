# OLED2C

**Convert images to C bitmap arrays — and C arrays back to images — with a live two-way pixel editor. For Arduino, ESP32, STM32 and Pico on SSD1306 OLED, Nokia 5110 and other LCDs.**

*Formerly LCD Mockup Studio.* A free browser tool in the same family as [image2cpp](https://github.com/javl/image2cpp), LCD Assistant and KasperCalc. Nothing to install, nothing uploaded.

### [▶ Open OLED2C in your browser](https://mitrazahiri.github.io/oled2c/)

[![Deploy to GitHub Pages](https://github.com/MitraZahiri/oled2c/actions/workflows/deploy.yml/badge.svg)](https://github.com/MitraZahiri/oled2c/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-facc15)](LICENSE)

<div align="center">
  <img src="docs/assets/oled2c_demo.gif" alt="Dropping a cat picture into OLED2C, choosing a dithering style and copying the C code" width="720" />
</div>

## What it does

- **Image → C array.** Drop or paste (<kbd>Ctrl</kbd>+<kbd>V</kbd>) a PNG, JPG, BMP or SVG and get a `PROGMEM` byte array for Adafruit_GFX, U8g2, XBM or MicroPython `framebuf`.
- **Color TFT screens.** Get RGB565 `uint16_t` code for ST7735, ST7789 and ILI9341 with Adafruit_GFX or TFT_eSPI.
- **C array → image.** Paste an existing `{ 0x00, 0xFF, ... }` array, XBM header or raw hex dump and see it on screen instantly.
- **Two-way pixel editor.** Click **Edit pixels** to draw, erase, fill or add lines and boxes. The C code updates as you draw, and the picture updates when you change the code.
- **Proper 1-bit dithering.** Atkinson, Floyd-Steinberg, Bayer and a scanline "wirephoto" engraver, with contrast / threshold / invert sliders.
- **Display mockups.** In the [Studio](https://mitrazahiri.github.io/oled2c/studio/), build editable screen layouts (text, frames, battery and signal icons) on SSD1306, ST7920, PCD8544, HD44780 and ST7789 presets, or vectorize a photo of a real screen.
- **Exports:** Arduino `.ino`, C `.h`, MicroPython, hex dump, JSON, 1:1 PNG and SVG. Projects can be shared as a single URL.

<div align="center">
  <img src="docs/assets/hex_demo.gif" alt="Pasting a C array into OLED2C, seeing the image and drawing on it while the code updates" width="720" />
</div>

## How it compares

[image2cpp](https://github.com/javl/image2cpp) by javl and contributors is the original, well-established tool for this job. It already converts in both directions. If you only need to convert images, it does that very well, and it handles some things OLED2C does not. OLED2C is a separate project that adds a pixel editor and screen mockups.

| | **OLED2C** | [image2cpp](https://github.com/javl/image2cpp) |
| :--- | :--- | :--- |
| Image → C array | ✅ | ✅ |
| C array → image | ✅ | ✅ |
| Dithering | Atkinson, Floyd-Steinberg, Bayer, threshold, scanline | Atkinson, Floyd-Steinberg, Bayer, threshold |
| 1-bit output, horizontal and vertical | ✅ | ✅ |
| LSB-first bytes for U8g2 / XBM | ✅ XBM output | ✅ "Swap bits" option |
| Image → RGB565 (color TFT) | ✅ | ✅ |
| Image → RGB888 | ❌ | ✅ |
| Several images at once, `GFXbitmapFont` output | ❌ | ✅ |
| MicroPython `framebuf` output | ✅ | ❌ |
| Pixel editor with live code sync | ✅ | ❌ |
| Screen mockups and shareable project links | ✅ | ❌ |
| Runs in the browser, nothing uploaded | ✅ | ✅ |
| License | MIT | GPL-3.0 |

*Checked against the image2cpp source on 25 December 2026. Spotted a mistake? Please [open an issue](https://github.com/MitraZahiri/oled2c/issues).*

## Quick recipes

### Logo → SSD1306 OLED code
1. Open [OLED2C](https://mitrazahiri.github.io/oled2c/) and drop or paste (<kbd>Ctrl</kbd>+<kbd>V</kbd>) your image.
2. Choose your screen and a style: **Threshold** for logos and text, **Atkinson** or **Floyd-Steinberg** for photos.
3. Choose the output: **Adafruit GFX**, **U8g2**, **MicroPython** or a complete Arduino sketch.
4. Copy the code or download the file. **Edit pixels** opens the bitmap in the pixel editor.

```c
const uint8_t logo[] PROGMEM = {
  0x00, 0x1f, 0x00, 0x00, 0x00, 0x3e, 0x00, 0x00,
  // ...
};
u8g2.drawXBMP(0, 0, 128, 64, logo);
```

### Existing C array → editable image
1. Open the **Code → Image** tab.
2. Paste the array, e.g. `static const unsigned char logo[] = { 0x00, 0xFF, ... };`. The size is detected for you.
3. Click **Open in full editor** and edit pixels with **Draw / Erase / Fill / Line**; the code updates as you go.
4. Download the PNG, or turn it into a full mockup.

➡️ **[Full feature list, pipeline and keyboard shortcuts](docs/FEATURES.md)**

## Run locally

```bash
git clone https://github.com/MitraZahiri/oled2c.git
cd oled2c
npm install
npm run dev     # local dev server
npm test        # unit tests
npm run build   # production bundle
```

## Contributing

Bug reports, feature ideas and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).
If the tool saved you time, a ⭐ helps other makers find it.

<a href="https://buymeacoffee.com/mitra.zahiri" target="_blank" rel="noopener noreferrer">
  <img src="docs/assets/buymeacoffee.png" alt="Buy Me A Coffee" height="40" />
</a>

## Thanks

- **[image2cpp](https://github.com/javl/image2cpp)** by [javl](https://github.com/javl) and its contributors: the original browser tool for turning images into byte arrays and back, used by makers for years. OLED2C is a separate codebase and does not include image2cpp code, but it follows the path image2cpp opened. If it helps you, please consider [supporting javl](https://github.com/sponsors/javl).
- **KasperCalc**, whose bitmap editor inspired the two-way pixel editor.

## Author

**Mitra Zahiri** · [GitHub](https://github.com/MitraZahiri) · [LinkedIn](https://www.linkedin.com/in/mitra-zahiri) · [Behance](https://www.behance.net/mitrazahiri98/projects)

## License

[MIT](LICENSE) © 2026 Mitra Zahiri
