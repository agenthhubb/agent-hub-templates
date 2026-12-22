import { onMounted } from 'vue'
import { useState } from '../state'

export function useTheme() {
  const dark = useState('theme-dark', () => false)
  onMounted(() => {
    dark.value = document.documentElement.classList.contains('dark')
  })
  function toggle() {
    dark.value = !dark.value
    document.documentElement.classList.toggle('dark', dark.value)
    try {
      localStorage.setItem('theme', dark.value ? 'dark' : 'light')
    } catch {}
  }
  return { dark, toggle }
}
