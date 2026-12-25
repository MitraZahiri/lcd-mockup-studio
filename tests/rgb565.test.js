import test from 'node:test'
import assert from 'node:assert/strict'
import { rgbToRgb565, imageDataToRgb565, rgb565ToRgba, formatRgb565Source } from '../src/export/rgb565.js'
import { parseHexInput, decodeHexToImageData, encodePixelsToBytes, formatBytesIntoSource } from '../src/display/hexDecoder.js'

const image = (...pixels) => ({ data: new Uint8ClampedArray(pixels.flatMap((p) => [...p, 255])) })

test('rgbToRgb565 gives the well-known color values', () => {
  assert.equal(rgbToRgb565(255, 0, 0), 0xf800)
  assert.equal(rgbToRgb565(0, 255, 0), 0x07e0)
  assert.equal(rgbToRgb565(0, 0, 255), 0x001f)
  assert.equal(rgbToRgb565(255, 255, 255), 0xffff)
  assert.equal(rgbToRgb565(255, 165, 0), 0xfd20)
})

test('invert flips every channel', () => {
  assert.deepEqual([...imageDataToRgb565(image([255, 0, 0], [0, 0, 0]), { invert: true })], [0x07ff, 0xffff])
})

test('generated RGB565 code opens again with the same size and colors', () => {
  // Every one of the 65536 values, so no digit pattern can trip the parser
  const words = Uint16Array.from({ length: 65536 }, (_, i) => i)
  const code = formatRgb565Source({ words, width: 256, height: 256, variableName: 'my logo' })
  assert.match(code, /static const uint16_t PROGMEM my_logo\[\] = \{/)

  const parsed = parseHexInput(code)
  assert.equal(parsed.isWords, true)
  assert.equal(parsed.formatSuggestion, 'rgb565_be')
  assert.equal(parsed.variableName, 'my_logo')
  assert.deepEqual([parsed.detectedWidth, parsed.detectedHeight], [256, 256])
  assert.equal(parsed.totalBytes, 131072)

  const decoded = decodeHexToImageData(parsed.bytes, 256, 256, { format: 'rgb565_be' })
  assert.ok(Buffer.from(decoded.data).equals(Buffer.from(rgb565ToRgba(words))))
})

test('8-bit arrays are still read as bytes', () => {
  const parsed = parseHexInput('const uint8_t a[] = { 0xF8, 0x00, 0x1, 0xFF };')
  assert.equal(parsed.isWords, false)
  assert.deepEqual([...parsed.bytes], [0xf8, 0, 1, 0xff])
})

test('writing back into a uint16_t array keeps 16-bit numbers', () => {
  const text = 'const uint16_t a[2] = { 0xF800, 0x001F };'
  const bytes = encodePixelsToBytes(new Uint8Array([1, 0]), 2, 1, 'rgb565_be')
  const out = formatBytesIntoSource(text, bytes, 2, 1, 'rgb565_be')
  assert.match(out, /a\[2\] = \{\s*0xFFFF, 0x0000\s*\}/)
})
