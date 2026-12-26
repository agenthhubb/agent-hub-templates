import { formatPrice, toFaDigits } from '@templates/core'
import type { Country, PathId } from './countries'

export interface Guide {
  title: string
  lead: string
  facts: Array<{ value: string; unit: string; label: string }>
  sections: Array<{ id: string; title: string; text?: string; rows?: Array<[string, string]>; steps?: Array<[string, string]>; list?: string[] }>
}

const n = toFaDigits
const euro = (v: number) => `${formatPrice(v)} یورو`

/** Builds the study / work / invest guide of a country from its row in countries.ts. */
export function buildGuide(c: Country, path: PathId): Guide {
  const year = c.living * 12
  const months = { value: n(c.months), unit: 'ماه', label: 'زمان معمول پرونده' }
  const living = { value: formatPrice(c.living), unit: 'یورو', label: 'هزینهٔ زندگی در ماه' }
  const settle = c.living * 2
  const papers = Math.round((c.living * 0.6) / 50) * 50

  if (path === 'study')
    return {
      title: `تحصیل در ${c.name}`,
      lead: c.intro,
      facts: [{ value: formatPrice(c.tuition), unit: 'یورو', label: 'شهریهٔ سالانه، حدودی' }, living, c.hours ? { value: n(c.hours), unit: 'ساعت', label: 'کار مجاز در هفته' } : { value: '—', unit: '', label: 'کار دانشجویی مجاز نیست' }, months],
      sections: [
        { id: 'who', title: 'چه کسی پذیرفته می‌شود؟', text: `دانشگاه‌های ${c.name} بیشتر از هر چیز به ارتباط رشتهٔ قبلی با رشتهٔ تازه و نمرهٔ درس‌های اصلی نگاه می‌کنند. زبان آموزش در بیشتر دوره‌ها ${c.language} است${c.language === 'انگلیسی' ? '.' : ' و شمار کمتری از دوره‌ها به انگلیسی برگزار می‌شوند.'}`, list: ['مدرک مرتبط با رشتهٔ مقصد', c.language === 'انگلیسی' ? 'مدرک زبان انگلیسی، معمولاً ۶ تا ۶٫۵' : `مدرک زبان ${c.language} یا انگلیسی، بسته به دوره`, 'توضیح روشن برای هر سال وقفهٔ تحصیلی'] },
        { id: 'cost', title: 'سال اول چقدر خرج دارد؟', rows: [['شهریه', euro(c.tuition)], ['دوازده ماه زندگی', euro(year)], ['پیش‌پرداخت خانه و خرید اولیه', euro(settle)], ['بلیت، بیمه و ویزا', euro(papers)], ['جمع سال اول', euro(c.tuition + year + settle + papers)]] },
        { id: 'steps', title: 'مراحل پرونده', steps: [['انتخاب دوره', 'سه تا پنج دوره که با مدرک و بودجهٔ شما جور باشد.'], ['مدارک و زبان', 'ترجمه، انگیزه‌نامه و ثبت آزمون زبان، هم‌زمان با هم.'], ['پذیرش', 'ارسال درخواست‌ها و پیگیری تا گرفتن نامهٔ پذیرش.'], ['ویزا', 'تمکن مالی، بیمه، وقت سفارت و تمرین مصاحبه.']] },
        { id: 'after', title: 'بعد از فارغ‌التحصیلی', text: c.stay ? `معمولاً ${n(c.stay)} ماه برای پیدا کردن کار مرتبط فرصت دارید. اگر قرارداد کار بگیرید، اقامت دانشجویی به اقامت کاری تبدیل می‌شود.` : 'اقامت دانشجویی با پایان تحصیل تمام می‌شود و برای ماندن باید از پیش قرارداد کار یا پروندهٔ دیگری داشته باشید.' },
      ],
    }

  if (path === 'work')
    return {
      title: `کار در ${c.name}`,
      lead: `بیشترین نیاز فعلی در ${c.jobs.split('، ').slice(0, 2).join(' و ')} است. قرارداد کار پیش از درخواست ویزا لازم است و کارفرما بخشی از پرونده را جلو می‌برد.`,
      facts: [{ value: formatPrice(c.salary), unit: 'یورو', label: 'شروع حقوق ماهانه، ناخالص' }, living, { value: n(c.jobs.split('، ').length), unit: 'حوزه', label: 'با کمبود نیرو' }, months],
      sections: [
        { id: 'who', title: 'چه شغل‌هایی شانس بیشتری دارند؟', list: c.jobs.split('، ').map((j) => `${j}: با دست‌کم دو سال سابقهٔ مستند`), text: 'سابقه‌ای که بیمه یا قرارداد نداشته باشد معمولاً حساب نمی‌شود. از همین حالا برای هر سال کار یک مدرک کنار بگذارید.' },
        { id: 'cost', title: 'از حقوق چه می‌ماند؟', rows: [['حقوق ناخالص', euro(c.salary)], ['مالیات و بیمه، حدود ۳۰٪', euro(Math.round(c.salary * 0.3))], ['هزینهٔ زندگی یک نفر', euro(c.living)], ['باقی‌مانده', euro(Math.max(0, Math.round(c.salary * 0.7) - c.living))]] },
        { id: 'steps', title: 'مراحل پرونده', steps: [['رزومه و مدارک', 'رزومه به شکل رایج همان کشور و سابقهٔ کار ترجمه‌شده.'], ['معادل‌سازی', 'برای درمان، آموزش و بعضی رشته‌های فنی اجباری است.'], ['قرارداد', 'درخواست به کارفرماها، مصاحبه و بررسی متن قرارداد.'], ['ویزا', 'تأیید ادارهٔ کار و وقت سفارت.']] },
        { id: 'after', title: 'خانواده هم می‌تواند بیاید؟', text: 'در بیشتر پرونده‌های کاری بله؛ همسر و فرزند زیر ۱۸ سال هم‌زمان یا چند ماه بعد اقدام می‌کنند. حقوق شما باید هزینهٔ آن‌ها را هم پوشش دهد.' },
      ],
    }

  return {
    title: `سرمایه‌گذاری در ${c.name}`,
    lead: `مسیر رایج در ${c.name}: ${c.route}. پیش از هر انتقال پول، منبع سرمایه و برنامهٔ مالی سال اول باید آماده باشد.`,
    facts: [{ value: formatPrice(c.invest), unit: 'یورو', label: 'کمترین سرمایهٔ معمول' }, living, { value: n(c.months > 6 ? 2 : 1), unit: 'سال', label: 'اعتبار اقامت اول' }, months],
    sections: [
      { id: 'who', title: 'این مسیر برای چه کسی است؟', text: `برای کسی که سرمایهٔ روشن و سابقهٔ مدیریت یا کسب‌وکار دارد. ${c.route} بدون فعالیت واقعی، در تمدید به مشکل می‌خورد.`, list: ['مدرک منبع سرمایه', 'سابقهٔ کسب‌وکار یا مدیریت', 'برنامهٔ مالی دست‌کم یک‌ساله'] },
      { id: 'cost', title: 'هزینه‌های سال اول', rows: [['سرمایهٔ اولیه', euro(c.invest)], ['ثبت، حسابدار و نشانی', euro(Math.round((c.living * 3) / 100) * 100)], ['دوازده ماه زندگی', euro(year)], ['جمع سال اول', euro(c.invest + Math.round((c.living * 3) / 100) * 100 + year)]] },
      { id: 'steps', title: 'مراحل پرونده', steps: [['بررسی منبع پول', 'مدارک فروش، ارث یا درآمد مرتب و ترجمه می‌شود.'], ['طرح کسب‌وکار', 'مشتری، هزینه و استخدام در یک متن کوتاه.'], ['ثبت یا خرید', 'با وکیل محلی و حساب امانی.'], ['اقامت', 'ارسال پرونده و پیگیری تا کارت اقامت.']] },
      { id: 'after', title: 'تمدید چگونه است؟', text: 'در تمدید به گردش مالی، مالیات پرداخت‌شده و حضور واقعی شما نگاه می‌کنند. دفتر حساب را از ماه اول مرتب نگه دارید.' },
    ],
  }
}
