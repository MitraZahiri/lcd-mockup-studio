// Drop-down menus and the phone panel switch of the Studio.

/** <details class="menu">: one open at a time, closed by a choice, an outside click or Escape. */
export function initMenus(root = document) {
  const menus = [...root.querySelectorAll('details.menu')]

  for (const menu of menus) {
    menu.addEventListener('toggle', () => {
      if (!menu.open) return
      for (const other of menus) if (other !== menu) other.open = false
    })
    // Check boxes keep the menu open, so several can be changed at once
    menu.addEventListener('click', (e) => {
      if (e.target.closest('.menu-items button, .menu-items a')) menu.open = false
    })
  }

  root.addEventListener('pointerdown', (e) => {
    for (const menu of menus) if (menu.open && !menu.contains(e.target)) menu.open = false
  })
  root.addEventListener('keydown', (e) => {
    const open = menus.find((menu) => menu.open)
    if (e.key !== 'Escape' || !open) return
    open.open = false
    open.querySelector('summary').focus()
  })
}

/** On phones only one side panel shows at a time. Selecting an element opens its properties. */
export function initPanelSwitch({ subscribe, getSelectedId, onLayout }) {
  const studio = document.querySelector('.studio')
  const buttons = [...document.querySelectorAll('.panel-switch [data-panel]')]

  function show(panel) {
    studio.dataset.panel = panel
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.panel === panel))
  }

  for (const b of buttons) b.addEventListener('click', () => show(b.dataset.panel))

  let selected = getSelectedId()
  subscribe(() => {
    const now = getSelectedId()
    if (now && now !== selected) show('right')
    selected = now
  })

  show('left')
  window.matchMedia('(max-width: 900px)').addEventListener('change', () => requestAnimationFrame(onLayout))
}
