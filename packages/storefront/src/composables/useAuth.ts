import { computed } from 'vue'
import { useState } from '../state'

// Demo-only auth: no backend, the "user" lives in client state.
export interface DemoUser {
  name: string
  phone: string
  email?: string
}

export function useAuth() {
  const user = useState<DemoUser | null>('auth-user', () => null)
  const loggedIn = computed(() => !!user.value)
  function login(phone: string, name = 'کاربر نمونه') {
    user.value = { name, phone }
  }
  function logout() {
    user.value = null
  }
  return { user, loggedIn, login, logout }
}
