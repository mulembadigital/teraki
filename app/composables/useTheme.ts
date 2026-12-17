export function useTheme() {
  const isDark = useState<boolean>('theme-dark', () => false)

  function set(dark: boolean) {
    isDark.value = dark
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', dark)
      localStorage.setItem('teraki-theme', dark ? 'dark' : 'light')
    }
  }

  const toggle = () => set(!isDark.value)

  onMounted(() => {
    const stored = localStorage.getItem('teraki-theme')
    const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches
    const dark = stored ? stored === 'dark' : prefers
    isDark.value = dark
    document.documentElement.classList.toggle('dark', dark)
  })

  return { isDark, toggle, set }
}
