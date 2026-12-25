import test from 'node:test'
import assert from 'node:assert/strict'
import { fitInside } from '../src/seo/fit.js'
import { toolHtml } from '../scripts/tool-html.js'

test('fitInside centers a square image on a 128x64 screen', () => {
  assert.deepEqual(fitInside(500, 500, 128, 64), { x: 32, y: 0, width: 64, height: 64 })
})

test('fitInside centers a very wide image vertically', () => {
  assert.deepEqual(fitInside(1000, 100, 128, 64), { x: 0, y: 25, width: 128, height: 13 })
})

test('fitInside stretches when proportions are not kept', () => {
  assert.deepEqual(fitInside(500, 500, 128, 64, false), { x: 0, y: 0, width: 128, height: 64 })
})

test('the image tool has every control the script needs, in both languages', () => {
  for (const lang of ['en', 'tr']) {
    const html = toolHtml('image', { lang })
    for (const role of ['file', 'drop', 'screen', 'width', 'height', 'keep', 'dither', 'threshold', 'invert', 'format', 'var', 'preview', 'output', 'status', 'copy', 'download', 'edit']) {
      assert.equal(html.split(`data-role="${role}"`).length, 2, `${lang} ${role}`)
    }
    assert.ok(!html.includes('undefined'))
  }
})
