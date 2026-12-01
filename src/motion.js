import { useLayoutEffect } from 'react'

/*
 * Site-wide "organic" motion, set up once from <App>:
 *
 * 1. Scroll reveal — headings, text, list items, buttons and photos in <main> and the footer
 *    ease in as they enter the viewport, staggered in reading order. Elements are picked up
 *    automatically (also ones React adds later); the outermost match wins so a card or list
 *    item reveals as one piece. Opt out with data-no-reveal on any ancestor; anything that
 *    already has its own `animate-*` entrance (heroes, dialogs) is left alone.
 * 2. Parallax — elements with data-parallax drift slightly slower than the page. The browser
 *    runs it off the scroll itself where it can (index.css); otherwise it is updated per frame.
 * 3. Page transitions — internal links fade the page out before navigating; pages fade in.
 *
 * All of it is skipped when the visitor prefers reduced motion (the `motion` class on <html>
 * is only set otherwise, in main.jsx).
 */

const TARGETS =
  'h1, h2, h3, h4, p, li, dt, dd, blockquote, figure, form, img, video, [data-reveal]'
const SCOPE = 'main, footer'
const STAGGER_MS = 70
const MAX_STAGGER = 5

export const motionEnabled = () => document.documentElement.classList.contains('motion')

function variantOf(el) {
  const tag = el.tagName
  if (tag === 'IMG' || tag === 'VIDEO') return 'media'
  if (tag === 'H1' || tag === 'H2') return 'heading'
  if (el.hasAttribute('data-reveal')) return 'lift'
  // A card or list item that is only a picture reveals like a picture.
  if (el.querySelector('img, video') && !el.textContent.trim()) return 'media'
  return 'text'
}

function isCandidate(el, scopeRoot) {
  if (!scopeRoot.contains(el) || el.dataset.rv) return false
  if (el.closest('[data-no-reveal]')) return false
  if (el.closest('[class*="animate-"]')) return false // already has its own entrance
  // Parallax photos already move with the scroll; an entrance on top would fight the drift.
  if (el.hasAttribute('data-parallax')) return false
  // Outermost wins: skip anything inside another (pending or done) reveal target.
  const parent = el.parentElement?.closest(TARGETS)
  return !(parent && el.closest(SCOPE)?.contains(parent))
}

function setupReveal() {
  const pending = new Set()

  // Hand the element back to its own styles (hover transitions etc.).
  const settle = (el) => {
    io.unobserve(el)
    pending.delete(el)
    el.classList.remove('rv', 'rv-in')
    el.style.removeProperty('--rv-delay')
    el.dataset.rv = 'done'
  }

  const io = new IntersectionObserver(
    (entries) => {
      const entering = []
      for (const e of entries) {
        if (!e.isIntersecting) continue
        // Already above the screen (an anchor jump, a restored scroll position): just show it,
        // rather than have it fade in later while the visitor scrolls back up.
        if (e.boundingClientRect.bottom <= 0) settle(e.target)
        else entering.push(e)
      }
      entering
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach(({ target: el }, i) => {
          io.unobserve(el)
          pending.delete(el)
          el.style.setProperty('--rv-delay', `${Math.min(i, MAX_STAGGER) * STAGGER_MS}ms`)
          el.classList.add('rv-in')
          const onEnd = (e) => {
            // animationend bubbles: a child finishing its own animation must not cut this one short.
            if (e.target !== el) return
            el.removeEventListener('animationend', onEnd)
            settle(el)
          }
          el.addEventListener('animationend', onEnd)
        })
    },
    // The huge top margin counts everything above the screen as "in", so content skipped over
    // is settled at once (above); the bottom margin lets elements rise a little into view first.
    { rootMargin: '100000px 0px -8% 0px', threshold: 0 },
  )

  const scan = (root) => {
    for (const scopeRoot of document.querySelectorAll(SCOPE)) {
      if (!root.contains(scopeRoot) && !scopeRoot.contains(root)) continue
      const base = scopeRoot.contains(root) ? root : scopeRoot
      const els = base.matches?.(TARGETS) ? [base, ...base.querySelectorAll(TARGETS)] : base.querySelectorAll(TARGETS)
      for (const el of els) {
        if (!isCandidate(el, scopeRoot)) continue
        el.dataset.rv = variantOf(el)
        el.classList.add('rv')
        pending.add(el)
        io.observe(el)
      }
    }
  }

  scan(document.body)

  // React renders more later (filters, accordions, language switch): pick those up too.
  const mo = new MutationObserver((records) => {
    for (const r of records) for (const n of r.addedNodes) if (n.nodeType === 1) scan(n)
  })
  mo.observe(document.body, { childList: true, subtree: true })

  return () => {
    io.disconnect()
    mo.disconnect()
    for (const el of pending) {
      el.classList.remove('rv', 'rv-in')
      delete el.dataset.rv
    }
  }
}

const strengthOf = (el) => Number(el.dataset.parallax) || 60

function setupParallax() {
  if (CSS.supports?.('animation-timeline: view()')) {
    // The browser drives the drift from the scroll position itself (index.css), so it stays
    // locked to the page; it only needs each photo's strength, also for photos added later.
    const prime = (root) => {
      const els = root.matches('[data-parallax]') ? [root] : root.querySelectorAll('[data-parallax]')
      for (const el of els) el.style.setProperty('--parallax-range', `${strengthOf(el)}px`)
    }
    prime(document.body)
    const mo = new MutationObserver((records) => {
      for (const r of records) for (const n of r.addedNodes) if (n.nodeType === 1) prime(n)
    })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => mo.disconnect()
  }

  let frame = 0
  const update = () => {
    frame = 0
    const vh = window.innerHeight
    for (const el of document.querySelectorAll('[data-parallax]')) {
      const box = (el.parentElement ?? el).getBoundingClientRect()
      if (box.bottom < -100 || box.top > vh + 100) continue
      const strength = strengthOf(el)
      // -1 when the box is entering from below, +1 when leaving at the top.
      const progress = (vh / 2 - (box.top + box.height / 2)) / (vh / 2 + box.height / 2)
      el.style.setProperty('--parallax', `${(progress * strength).toFixed(1)}px`)
    }
  }
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  return () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    cancelAnimationFrame(frame)
  }
}

function setupPageTransitions() {
  const root = document.documentElement
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = e.target.closest?.('a[href]')
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return
    const url = new URL(a.href, window.location.href)
    if (url.origin !== window.location.origin) return
    // Same page (anchors like #request): let the browser scroll smoothly.
    if (url.pathname === window.location.pathname) return
    e.preventDefault()
    root.classList.add('is-leaving')
    setTimeout(() => window.location.assign(url.href), 320)
  }
  // Coming back via the back button restores the page from cache — undo the fade.
  const onShow = () => root.classList.remove('is-leaving')
  document.addEventListener('click', onClick)
  window.addEventListener('pageshow', onShow)
  return () => {
    document.removeEventListener('click', onClick)
    window.removeEventListener('pageshow', onShow)
  }
}

/** Runs before the first paint so nothing flashes before it starts hidden. */
export function useOrganicMotion() {
  useLayoutEffect(() => {
    if (!motionEnabled()) return
    const cleanups = [setupReveal(), setupParallax(), setupPageTransitions()]
    return () => cleanups.forEach((fn) => fn())
  }, [])
}
