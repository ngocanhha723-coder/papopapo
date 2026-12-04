const menu = document.querySelector<HTMLButtonElement>('.menu-toggle')!
const nav = document.querySelector<HTMLElement>('#site-nav')!

menu.hidden = false

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false')
}

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') === 'false'))
})

nav.addEventListener('click', event => {
  if (event.target instanceof HTMLAnchorElement) closeMenu()
})

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu()
    menu.focus()
  }
})
