import { toValue, watchEffect, type MaybeRefOrGetter } from 'vue'

export interface HeadInput {
  title?: MaybeRefOrGetter<string>
  meta?: Array<{ name: string; content: string }>
}

const metaTag = (name: string) => document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)

/** The title and description written in the template's index.html. */
const defaults = { title: document.title, description: metaTag('description')?.content ?? '' }

function setMeta(name: string, content: string) {
  let tag = metaTag(name)
  if (!tag) {
    tag = document.createElement('meta')
    tag.name = name
    document.head.append(tag)
  }
  tag.content = content
}

/** Back to the defaults, before the next page sets its own. */
export function resetHead() {
  document.title = defaults.title
  if (defaults.description) setMeta('description', defaults.description)
}

/** Page title and meta tags; follows reactive values. */
export function useHead(input: MaybeRefOrGetter<HeadInput>) {
  watchEffect(() => {
    const head = toValue(input)
    const title = toValue(head.title)
    if (title) document.title = title
    head.meta?.forEach((m) => setMeta(m.name, m.content))
  })
}
