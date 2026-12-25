// Fills the placeholders of the hand-written pages (index.html, studio/index.html).
//
//   <!-- analytics -->     the analytics settings, which live only in index.html
//   <!-- tool:image -->    the image → code converter
//   <!-- tool:hex -->      the code → image converter

import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { toolHtml } from './tool-html.js'

const INDEX = join(dirname(fileURLToPath(import.meta.url)), '..', 'index.html')

export function analyticsConfig() {
  const html = readFileSync(INDEX, 'utf8')
  const code = (key) => {
    const match = html.match(new RegExp(`^\\s*${key}: '([\\w.-]*)'`, 'm'))
    if (!match) throw new Error(`${key} not found in index.html`)
    return match[1]
  }
  return JSON.stringify({
    gaMeasurementId: code('gaMeasurementId'),
    goatCounterCode: code('goatCounterCode'),
    debug: false,
  })
}

export function fillPlaceholders(html) {
  return html
    .replace('<!-- analytics -->', () => `<script>window.LCD_ANALYTICS_CONFIG = ${analyticsConfig()};</script>`)
    .replace('<!-- tool:image -->', () => toolHtml('image'))
    .replace('<!-- tool:hex -->', () => toolHtml('hex'))
}

/** Vite plugin */
export function siteHtml() {
  return {
    name: 'oled2c-site-html',
    transformIndexHtml: { order: 'pre', handler: fillPlaceholders },
  }
}
