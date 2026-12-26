import { countries } from './countries'

export interface MenuTab { title: string; icon: string }
export interface MenuItem { tab: string; group: string; title: string; flag: string; href: string }

type Links = Array<[title: string, href: string]>
const by = (path: string, prefix: string, slugs: string): Links => slugs.split(' ').map((s) => [`${prefix} ${countries.find((c) => c.slug === s)?.name ?? s}`, `/countries/${s}/${path}`])

const tree: Array<{ title: string; icon: string; groups: Record<string, Links> }> = [
  {
    title: 'مهاجرت تحصیلی', icon: 'study',
    groups: {
      'تحصیل در خارج': by('study', 'تحصیل در', 'uk germany italy france hungary canada netherlands austria sweden poland'),
      'رشته‌ها': [['پزشکی و دندان‌پزشکی', '/offers?field=پزشکی'], ['مهندسی', '/offers?field=مهندسی'], ['فناوری و نرم‌افزار', '/offers?field=فناوری'], ['هنر و معماری', '/offers?field=هنر و معماری'], ['مدیریت', '/offers?field=کسب‌وکار']],
      'مدارک و آزمون': [['ترتیب کارهای پرونده', '/mag/study-file-order'], ['انگیزه‌نامه', '/mag/motivation-letter'], ['تمکن مالی دانشجو', '/mag/proof-of-funds'], ['کار دانشجویی', '/mag/student-jobs']],
      'مقایسهٔ کشورها': [['آلمان یا اتریش؟', '/mag/germany-or-austria'], ['ارزان‌ترین کشورها', '/countries?tag=ارزان'], ['سریع‌ترین پذیرش‌ها', '/countries?tag=سریع'], ['کشورهای انگلیسی‌زبان', '/countries?language=انگلیسی']],
    },
  },
  {
    title: 'دریافت ویزا', icon: 'stamp',
    groups: {
      'ویزای تحصیلی': by('study', 'ویزای', 'germany france italy uk hungary china russia'),
      'ویزای کار': by('work', 'ویزای کار', 'germany austria canada netherlands australia sweden'),
      'پیش از سفارت': [['مدارک کیف دستی', '/mag/packing-documents'], ['پس از رد ویزا', '/mag/visa-refusal'], ['گردش حساب', '/mag/proof-of-funds']],
      'با ما': [['رزرو وقت مشاوره', '/reservation'], ['پرونده‌های موفق', '/cases'], ['ارزیابی اولیه', '/assessment']],
    },
  },
  {
    title: 'سرمایه‌گذاری', icon: 'invest',
    groups: {
      'سرمایه‌گذاری در خارج': by('invest', 'سرمایه‌گذاری در', 'turkey uae spain hungary canada austria romania'),
      'ثبت شرکت': [['ثبت شرکت، بدون خیال‌پردازی', '/mag/company-registration'], ['امارات، منطقهٔ آزاد', '/countries/uae/invest'], ['رومانی', '/countries/romania/invest'], ['لهستان', '/countries/poland/invest']],
      'اقامت با تمکن': [['اسپانیا', '/countries/spain/invest'], ['ایتالیا', '/countries/italy/invest'], ['اتریش', '/countries/austria/invest']],
      'فرصت‌ها': [['فرصت‌های سرمایه‌گذاری', '/offers?kind=سرمایه‌گذاری'], ['ویزای نوآوری فرانسه', '/countries/france/invest']],
    },
  },
  {
    title: 'مهاجرت کاری', icon: 'briefcase',
    groups: {
      'کار در خارج': by('work', 'کار در', 'germany canada austria netherlands australia uk sweden poland'),
      'شغل‌های پرتقاضا': [['پرستاری و درمان', '/offers?field=پزشکی'], ['برنامه‌نویسی', '/offers?field=فناوری'], ['مهندسی', '/offers?field=مهندسی']],
      'پیش از رفتن': [['مهاجرت با بچه', '/mag/family-move'], ['کار دانشجویی', '/mag/student-jobs'], ['مدارک همراه', '/mag/packing-documents']],
      'فرصت‌ها': [['فرصت‌های شغلی', '/offers?kind=کار'], ['ارزیابی رزومه', '/assessment']],
    },
  },
  {
    title: 'کشور مقصد', icon: 'pin',
    groups: {
      'محبوب‌ترین‌ها': countries.filter((c) => c.tags.includes('محبوب')).slice(0, 7).map((c) => [c.name, `/countries/${c.slug}`]),
      'کم‌هزینه': countries.filter((c) => c.tags.includes('ارزان')).slice(3, 10).map((c) => [c.name, `/countries/${c.slug}`]),
      'سریع': countries.filter((c) => c.tags.includes('سریع')).map((c) => [c.name, `/countries/${c.slug}`]),
      'همهٔ کشورها': [['فهرست کامل کشورها', '/countries'], ['اروپا', '/countries?continent=اروپا'], ['آسیا', '/countries?continent=آسیا'], ['آمریکا', '/countries?continent=آمریکا']],
    },
  },
  {
    title: 'زندگی و خانواده', icon: 'home',
    groups: {
      'خانواده': [['مهاجرت با بچه', '/mag/family-move'], ['تمکن مالی خانواده', '/mag/proof-of-funds']],
      'روزهای اول': [['مدارک کیف دستی', '/mag/packing-documents'], ['کار دانشجویی', '/mag/student-jobs']],
      'گذر': [['دربارهٔ ما', '/about'], ['دفترها', '/contact'], ['مجله', '/mag'], ['قوانین', '/terms']],
    },
  },
]

export const menuTabs: MenuTab[] = tree.map(({ title, icon }) => ({ title, icon }))
export const menuItems: MenuItem[] = tree.flatMap((t) =>
  Object.entries(t.groups).flatMap(([group, links]) => links.map(([title, href]) => ({ tab: t.title, group, title, flag: t.title === 'کشور مقصد' && !href.includes('?') ? (countries.find((c) => c.name === title)?.flag ?? '') : '', href }))),
)
