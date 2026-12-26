/** Page links from Aparat and YouTube → their embed address; '' for a plain video file. */
export function embedUrl(url: string): string {
  const aparat = /aparat\.com\/v\/([\w-]+)/.exec(url)
  if (aparat) return `https://www.aparat.com/video/video/embed/videohash/${aparat[1]}/vt/frame`
  const youtube = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/.exec(url)
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}`
  return /\/embed\//.test(url) ? url : ''
}
