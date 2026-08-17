import { renderHeader, renderFooter, initReveal } from '../main.js'

renderHeader('docs')
renderFooter()
initReveal()

// Highlight active doc nav item on scroll
const links = document.querySelectorAll('.docs-nav a')
const sections = document.querySelectorAll('.docs-section')
if ('IntersectionObserver' in window && links.length) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'))
        const active = document.querySelector(`.docs-nav a[href="#${entry.target.id}"]`)
        if (active) active.classList.add('active')
      }
    })
  }, { rootMargin: '-20% 0px -70% 0px' })
  sections.forEach(s => obs.observe(s))
}
