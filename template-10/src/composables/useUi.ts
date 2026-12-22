import { useState } from '@templates/storefront'

export function useUi() {
  return { bagOpen: useState('m-bag', () => false), menuOpen: useState('m-menu', () => false), findOpen: useState('m-find', () => false) }
}
