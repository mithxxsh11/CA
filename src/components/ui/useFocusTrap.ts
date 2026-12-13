import { useEffect } from 'react'
import type { RefObject } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

interface FocusTrapOptions {
  /** Optional selector for the element that should receive focus first. */
  initialFocusSelector?: string
}

/**
 * Keeps keyboard focus inside an open overlay and returns focus to the
 * element that opened it when the overlay closes. Escape is intentionally
 * left to the owning component so each overlay can close itself.
 */
export function useFocusTrap<T extends HTMLElement>(
  active: boolean,
  containerRef: RefObject<T | null>,
  options: FocusTrapOptions = {},
) {
  const { initialFocusSelector } = options

  useEffect(() => {
    if (!active) return

    const previous = document.activeElement as HTMLElement | null
    const node = containerRef.current
    if (!node) return

    const focusFirst = () => {
      const preferred = initialFocusSelector
        ? node.querySelector<HTMLElement>(initialFocusSelector)
        : null
      const first = preferred ?? node.querySelector<HTMLElement>(FOCUSABLE) ?? node
      first.focus()
    }

    const raf = requestAnimationFrame(focusFirst)

    const getItems = () =>
      Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => !el.hasAttribute('disabled') && (el.offsetParent !== null || el === document.activeElement),
      )

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const items = getItems()
      if (!items.length) {
        event.preventDefault()
        node.focus()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKeyDown)
      previous?.focus?.()
    }
  }, [active, containerRef, initialFocusSelector])
}
