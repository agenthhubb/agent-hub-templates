import { reactive } from 'vue'

export const toast = reactive({ text: '', open: false })
let timer: ReturnType<typeof setTimeout> | undefined

export function showToast(text: string) {
  toast.text = text
  toast.open = true
  clearTimeout(timer)
  timer = setTimeout(() => (toast.open = false), 2200)
}
