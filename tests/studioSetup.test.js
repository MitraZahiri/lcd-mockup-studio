import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8')

test('every init function of the Studio is also called', () => {
  const local = [...main.matchAll(/^(?:async )?function (init\w+)/gm)].map((m) => m[1])
  const imported = [...main.matchAll(/import \{([^}]*)\}/g)].flatMap((m) => m[1].match(/\binit\w+/g) || [])
  const names = [...new Set([...local, ...imported])]
  assert.ok(names.includes('initMenus') && names.includes('initShortcutsModal'))

  const code = main.replace(/import \{[^}]*\}/g, '').replace(/function init\w+/g, '')
  for (const name of names) assert.match(code, new RegExp(`\\b${name}\\(`), `${name} is never called`)
})
