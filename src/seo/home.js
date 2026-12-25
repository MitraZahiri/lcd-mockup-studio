// The home page: both converters behind two tabs.

import './landing.js'

const tabs = [...document.querySelectorAll('[role="tab"]')]
const panelOf = (tab) => document.getElementById(tab.getAttribute('aria-controls'))

function select(tab, { focus = false } = {}) {
  for (const t of tabs) {
    const active = t === tab
    t.setAttribute('aria-selected', String(active))
    t.tabIndex = active ? 0 : -1
    panelOf(t).hidden = !active
  }
  if (focus) tab.focus()
}

for (const tab of tabs) {
  tab.addEventListener('click', () => select(tab))
  tab.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    select(tabs[(tabs.indexOf(tab) + 1) % tabs.length], { focus: true })
  })
}

// An image pasted while "Code → Image" is open belongs to the other tab
document.addEventListener('image-loaded', () => select(document.getElementById('tab-image')))

// Direct link: /oled2c/#code
if (location.hash === '#code') select(document.getElementById('tab-code'))
