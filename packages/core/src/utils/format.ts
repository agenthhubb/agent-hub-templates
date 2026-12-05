const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹'

/** 1234 → "۱۲۳۴" (works without font features) */
export function toFaDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]!)
}

/** 2150000 → "۲,۱۵۰,۰۰۰" */
export function formatPrice(value: number): string {
  return toFaDigits(Math.round(value).toLocaleString('en-US'))
}

/** 4.8 → "۴.۸" */
export function formatNumber(value: number, fractionDigits = 1): string {
  const fixed = Number.isInteger(value) ? String(value) : value.toFixed(fractionDigits)
  return toFaDigits(fixed)
}

const dayMonth = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long' })

/** ISO date → "۱۲ آبان" (Jalali) */
export function formatDayMonth(iso: string): string {
  return dayMonth.format(new Date(iso))
}

const fullDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric' })

/** ISO date → "۱۲ آبان ۱۴۰۵" (Jalali) */
export function formatDate(iso: string | Date): string {
  return fullDate.format(typeof iso === 'string' ? new Date(iso) : iso)
}

/** "۰۹۱۲" / "٠٩١٢" → "0912" — normalise user input before validating it */
export function toLatinDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
}

/** Iranian mobile number: 09xxxxxxxxx (also accepts +98 / 0098 and Persian digits) */
export function isIranMobile(value: string): boolean {
  const v = toLatinDigits(value).replace(/[\s-]/g, '').replace(/^(\+98|0098)/, '0')
  return /^09\d{9}$/.test(v)
}

const relative = new Intl.RelativeTimeFormat('fa', { numeric: 'always' })

/** ISO date → "۲ روز پیش" */
export function formatRelative(iso: string, now: Date = new Date()): string {
  const diff = new Date(iso).getTime() - now.getTime()
  const minutes = Math.round(diff / 60000)
  if (Math.abs(minutes) < 60) return relative.format(minutes, 'minute')
  const hours = Math.round(minutes / 60)
  if (Math.abs(hours) < 24) return relative.format(hours, 'hour')
  const days = Math.round(hours / 24)
  if (Math.abs(days) < 30) return relative.format(days, 'day')
  const months = Math.round(days / 30)
  if (Math.abs(months) < 12) return relative.format(months, 'month')
  return relative.format(Math.round(months / 12), 'year')
}

/** "**پرفروش** ترین ها" → segments for mixed-weight titles */
export function parseEmphasis(text: string): Array<{ text: string; strong: boolean }> {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('**') && part.endsWith('**')
        ? { text: part.slice(2, -2), strong: true }
        : { text: part, strong: false },
    )
}
