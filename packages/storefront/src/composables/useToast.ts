import { useState } from '../state'

export interface Toast {
  id: number
  text: string
  tone: 'info' | 'success' | 'error'
}

let seq = 0
export function useToast() {
  const toasts = useState<Toast[]>('toasts', () => [])
  function push(text: string, tone: Toast['tone'] = 'info') {
    const id = ++seq
    toasts.value = [...toasts.value, { id, text, tone }]
    setTimeout(() => dismiss(id), 2600)
  }
  const dismiss = (id: number) => (toasts.value = toasts.value.filter((t) => t.id !== id))
  return { toasts, push, dismiss }
}
