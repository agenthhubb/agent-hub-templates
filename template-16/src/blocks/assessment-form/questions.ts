import { formatPrice, toFaDigits, toLatinDigits } from '@templates/core'
import { countries, type Country, type PathId } from '@/content/countries'

export interface Option { value: string; label: string; hint?: string }
export type Answers = Record<string, string>
export interface Question {
  id: string
  /** short name on the answer sheet */
  row: string
  title: string
  help: string
  options?: Option[]
  /** typed answer */
  input?: { min: number; max: number; unit: string; step: string }
  /** the two language selects */
  languages?: boolean
}

export const levels: Option[] = [{ value: '0', label: 'بلد نیستم' }, { value: '1', label: 'پایه' }, { value: '2', label: 'متوسط' }, { value: '3', label: 'خوب، با مدرک' }]
export const otherLanguages = ['آلمانی', 'فرانسوی', 'ایتالیایی', 'اسپانیایی', 'ترکی', 'روسی', 'عربی']

const goal: Question = {
  id: 'goal', row: 'هدف', title: 'برای چه می‌خواهید بروید؟', help: 'اگر دو هدف دارید، آن را انتخاب کنید که زودتر باید به نتیجه برسد.',
  options: [{ value: 'study', label: 'تحصیل', hint: 'کارشناسی، ارشد، دکترا یا دورهٔ زبان' }, { value: 'work', label: 'کار', hint: 'با قرارداد کارفرما یا ویزای جست‌وجوی کار' }, { value: 'invest', label: 'سرمایه‌گذاری', hint: 'ثبت شرکت، خرید ملک یا اقامت با تمکن' }],
}
const age: Question = { id: 'age', row: 'سن', title: 'چند سال دارید؟', help: 'در بعضی کشورها سن روی امتیاز یا نوع ویزا اثر دارد.', input: { min: 15, max: 80, unit: 'سال', step: '1' } }
const degree: Question = {
  id: 'degree', row: 'آخرین مدرک', title: 'آخرین مدرکی که گرفته‌اید چیست؟', help: 'اگر هنوز درس می‌خوانید، مدرک قبلی را انتخاب کنید.',
  options: [{ value: '1', label: 'دیپلم' }, { value: '2', label: 'کاردانی' }, { value: '3', label: 'کارشناسی' }, { value: '4', label: 'کارشناسی ارشد' }, { value: '5', label: 'دکترا' }],
}
const grade: Question = { id: 'grade', row: 'معدل', title: 'معدل همان مدرک چند است؟', help: 'از ۲۰، حتی اگر حدودی یادتان است.', input: { min: 10, max: 20, unit: 'از ۲۰', step: '0.01' } }
const experience: Question = {
  id: 'experience', row: 'سابقهٔ کار', title: 'چند سال سابقهٔ کار با بیمه یا قرارداد دارید؟', help: 'فقط سال‌هایی را حساب کنید که برایشان مدرک دارید.',
  options: [{ value: '0', label: 'ندارم' }, { value: '1', label: 'یک تا دو سال' }, { value: '3', label: 'سه تا پنج سال' }, { value: '6', label: 'بیشتر از پنج سال' }],
}
const source: Question = {
  id: 'source', row: 'منبع سرمایه', title: 'سرمایهٔ شما از کجا آمده است؟', help: 'اولین چیزی که بانک و ادارهٔ مهاجرت می‌پرسند همین است.',
  options: [{ value: 'business', label: 'درآمد کسب‌وکار', hint: 'با اظهارنامه یا صورت‌حساب' }, { value: 'property', label: 'فروش ملک یا دارایی', hint: 'با سند یا مبایعه‌نامه' }, { value: 'family', label: 'ارث یا کمک خانواده', hint: 'با گواهی یا هبه‌نامه' }, { value: 'mixed', label: 'هنوز مدرکی برایش ندارم' }],
}
const language: Question = { id: 'english', row: 'زبان', title: 'زبان‌های خارجی را در چه حدی بلدید؟', help: 'سطح واقعی امروز را بنویسید، نه سطحی که قرار است به آن برسید.', languages: true }
const budget: Question = {
  id: 'budget', row: 'بودجهٔ سال اول', title: 'برای سال اول چقدر کنار گذاشته‌اید؟', help: 'شهریه و زندگی یک نفر روی هم. اگر به ریال فکر می‌کنید، با نرخ امروز حساب کنید.',
  options: [{ value: '8000', label: 'تا ۸ هزار یورو' }, { value: '15000', label: '۸ تا ۱۵ هزار یورو' }, { value: '30000', label: '۱۵ تا ۳۰ هزار یورو' }, { value: '60000', label: 'بیشتر از ۳۰ هزار یورو' }],
}
const capital: Question = {
  id: 'budget', row: 'سرمایه', title: 'چقدر می‌توانید سرمایه‌گذاری کنید؟', help: 'جدا از هزینهٔ زندگی سال اول.',
  options: [{ value: '30000', label: 'تا ۳۰ هزار یورو' }, { value: '80000', label: '۳۰ تا ۸۰ هزار یورو' }, { value: '200000', label: '۸۰ تا ۲۰۰ هزار یورو' }, { value: '900000', label: 'بیشتر از ۲۰۰ هزار یورو' }],
}
const family: Question = {
  id: 'family', row: 'همراهان', title: 'چه کسی همراه شما می‌آید؟', help: 'همراه، هم روی هزینه اثر دارد و هم روی نوع ویزا.',
  options: [{ value: '1', label: 'تنها می‌روم' }, { value: '2', label: 'با همسرم' }, { value: '3', label: 'با همسر و فرزند' }, { value: '4', label: 'با فرزندم' }],
}
const when: Question = {
  id: 'when', row: 'زمان رفتن', title: 'کی می‌خواهید آنجا باشید؟', help: 'زمان معمول پروندهٔ هر کشور را با همین جواب مقایسه می‌کنیم.',
  options: [{ value: '6', label: 'تا شش ماه دیگر' }, { value: '12', label: 'تا یک سال دیگر' }, { value: '24', label: 'عجله ندارم' }],
}

/** Always eight questions; the fourth depends on the goal. */
export function questionsFor(answers: Answers): Question[] {
  const fourth = answers.goal === 'work' ? experience : answers.goal === 'invest' ? source : grade
  return [goal, age, degree, fourth, language, answers.goal === 'invest' ? capital : budget, family, when]
}

export const numeric = (value: string | undefined) => Number(toLatinDigits(value ?? '').replace(/[٫/،,]/g, '.')) || 0

/** What the sheet shows for a question, or '' while it is unanswered. */
export function answerText(q: Question, answers: Answers): string {
  const value = answers[q.id]
  if (!value) return ''
  if (q.languages) return [`انگلیسی: ${levels[Number(value)]?.label}`, answers.other && Number(answers.otherLevel) ? `${answers.other}: ${levels[Number(answers.otherLevel)]?.label}` : ''].filter(Boolean).join('، ')
  if (q.input) return numeric(value) < q.input.min || numeric(value) > q.input.max ? '' : `${toFaDigits(value.replace('.', '٫'))}${q.id === 'age' ? ' سال' : ''}`
  return q.options?.find((o) => o.value === value)?.label ?? ''
}

export interface Match { country: Country; path: PathId; good: string[]; todo: string[] }

/** Plain rules over the sample figures in countries.ts. Each point given or taken is also shown to the visitor as a sentence. */
export function matchCountries(a: Answers): Match[] {
  const path = (a.goal ?? 'study') as PathId
  const budgetEuro = Number(a.budget)
  const people = Number(a.family) || 1
  const months = Number(a.when)
  const euro = (v: number) => `${formatPrice(v)} یورو`

  return countries
    .map((country) => {
      const good: string[] = []
      const todo: string[] = []
      let score = 0
      const level = country.language === 'انگلیسی' ? Number(a.english) : country.language === a.other ? Number(a.otherLevel) : 0
      const english = Number(a.english)

      if (level >= 2) { score += 3; good.push(`زبان ${country.language} شما برای شروع کافی است.`) }
      else if (path === 'study' && english >= 2) { score += 1.5; good.push('دورهٔ انگلیسی‌زبان دارد و انگلیسی شما به آن می‌رسد.') }
      else { score -= path === 'invest' ? 0.3 : 1; todo.push(path === 'invest' ? `برای کارهای روزمره به زبان ${country.language} یا یک همکار محلی نیاز دارید.` : `زبان ${country.language} را تا سطح متوسط برسانید.`) }

      if (path === 'invest') {
        if (budgetEuro >= country.invest) { score += 3 + Math.min(1, country.invest / 200000); good.push(`${country.route} از حدود ${euro(country.invest)} شروع می‌شود و در بودجهٔ شماست.`) }
        else { score -= 5; todo.push(`برای ${country.route} دست‌کم ${euro(country.invest)} لازم است.`) }
        if (a.source === 'mixed') todo.push('پیش از هر کاری، مدرک منبع سرمایه را آماده کنید.')
      } else {
        const need = path === 'study' ? country.tuition + country.living * 12 * (1 + (people - 1) * 0.6) : country.living * 4 * (1 + (people - 1) * 0.6)
        const cost = euro(Math.round(need / 100) * 100)
        if (budgetEuro >= need) { score += 3; good.push(path === 'study' ? `سال اول حدود ${cost} خرج دارد که در بودجهٔ شماست.` : `چهار ماه اول تا رسیدن حقوق، حدود ${cost} لازم دارید که دارید.`) }
        else { score -= Math.min(5, ((need - budgetEuro) / need) * 7); todo.push(path === 'study' ? `سال اول حدود ${cost} خرج دارد؛ بورسیه یا کمک‌هزینه لازم می‌شود.` : `برای چهار ماه اول حدود ${cost} کنار بگذارید.`) }
      }

      if (path === 'study') {
        const mark = numeric(a.grade)
        if (mark >= 16) { score += country.tuition < 5000 ? 1.2 : 0.8; if (country.tuition < 5000) good.push('با این معدل می‌توانید برای بورسیه هم درخواست بدهید.') }
        else if (mark < 14) { score -= country.tuition < 2000 ? 1.5 : 0.4; if (country.tuition < 2000) todo.push('معدل برای دانشگاه‌های دولتی پایین است؛ سابقهٔ کار یا دورهٔ پیش‌نیاز کمک می‌کند.') }
      }
      if (path === 'work') {
        score += Math.min(1.5, country.salary / 3000)
        if (Number(a.experience) >= 3) { score += 1; good.push(`سابقهٔ شما برای این حوزه‌ها کافی است: ${country.jobs}.`) }
        else todo.push('سابقهٔ مستند را به سه سال نزدیک کنید؛ کارفرماها اول همین را می‌پرسند.')
      }
      if (months && country.months <= months) { score += 1; good.push(`پرونده معمولاً ${toFaDigits(country.months)} ماه طول می‌کشد و به زمان شما می‌رسد.`) }
      else if (months) { score -= 2; todo.push(`پرونده معمولاً ${toFaDigits(country.months)} ماه طول می‌کشد؛ دیرتر از زمان شما.`) }
      if (country.tags.includes('محبوب')) score += 0.3
      return { country, path, good, todo, score }
    })
    .sort((x, y) => y.score - x.score)
    .slice(0, 3)
}

const KEY = 't16-assessment'
export function saveAnswers(answers: Answers, at: number) {
  try { sessionStorage.setItem(KEY, JSON.stringify({ answers, at })) } catch { /* private mode */ }
}
export function loadAnswers(): { answers: Answers; at: number } | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
    return saved?.answers ? { answers: saved.answers, at: Number(saved.at) || 0 } : null
  } catch { return null }
}
export function dropAnswers() {
  try { sessionStorage.removeItem(KEY) } catch { /* private mode */ }
}
