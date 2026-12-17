export function useLenis() {
  const reduced = usePrefersReducedMotion()
  let lenis: { destroy: () => void } | null = null

  onMounted(async () => {
    if (reduced.value) return
    const { default: Lenis } = await import('lenis')
    lenis = new Lenis({ autoRaf: true, anchors: true })
  })

  onBeforeUnmount(() => {
    lenis?.destroy()
    lenis = null
  })
}
