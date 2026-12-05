/**
 * Scroll-reveal: fades/slides `.reveal` elements in as they enter the viewport.
 *
 * Robust against client navigation AND locale changes: a MutationObserver
 * picks up every `.reveal` node added to the DOM (no reliance on route hooks),
 * and a safety net guarantees nothing ever stays permanently hidden.
 */
export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.server) return

  const root = document.documentElement

  // If IntersectionObserver is unavailable, never hide anything.
  if (!('IntersectionObserver' in window)) return

  // Reveal everything already on-screen BEFORE hiding the rest, so above-the-fold
  // content (the hero) never flashes hidden / half-rendered on first load.
  document.querySelectorAll('.reveal').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('reveal-in')
  })

  root.classList.add('reveal-on')

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-in')
          io.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -5% 0px' },
  )

  const observe = (el: Element) => {
    if (
      el.classList?.contains('reveal') &&
      !el.classList.contains('reveal-in')
    ) {
      io.observe(el)
    }
  }

  const scan = (target: ParentNode | Document = document) => {
    target.querySelectorAll?.('.reveal:not(.reveal-in)').forEach(observe)
  }

  // Reveal anything already on-screen right now (covers nav/locale re-renders
  // where the element mounts already inside the viewport).
  const revealVisible = () => {
    document.querySelectorAll('.reveal:not(.reveal-in)').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight && r.bottom > 0) {
        el.classList.add('reveal-in')
        io.unobserve(el)
      }
    })
  }

  // Catch every reveal element added later (route change, i18n re-render, etc.)
  const mo = new MutationObserver((mutations) => {
    let added = false
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        if (node.nodeType !== 1) return
        added = true
        const el = node as Element
        observe(el)
        el.querySelectorAll?.('.reveal:not(.reveal-in)').forEach(observe)
      })
    }
    if (added) requestAnimationFrame(revealVisible)
  })
  mo.observe(document.body, { childList: true, subtree: true })

  // Initial pass.
  requestAnimationFrame(() => {
    scan()
    revealVisible()
  })

  // Belt-and-suspenders: after every route change, re-scan and reveal anything
  // already on-screen so navigation never leaves hero/section text hidden.
  nuxtApp.hook('page:finish', () => {
    requestAnimationFrame(() => {
      scan()
      revealVisible()
    })
  })
})
