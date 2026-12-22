import { discountPercent } from '../utils/format'

// Mock catalog shared by the storefront templates (6–14). Brands and products are fictional.

export interface Category {
  slug: string
  title: string
  en: string
  icon: string // lucide component name
  image: string
  count: number
}

export interface Brand {
  slug: string
  title: string
  en: string
}

export interface ProductColor {
  name: string
  hex: string
}

export interface SpecGroup {
  title: string
  items: [string, string][]
}

export interface Product {
  id: number
  slug: string
  title: string
  en: string
  category: string
  brand: string
  price: number
  oldPrice?: number
  rating: number
  reviewCount: number
  image: string
  images: string[]
  colors: ProductColor[]
  stock: number
  tags: ('new' | 'bestseller' | 'special' | 'popular')[]
  soldPercent: number
  short: string
  features: [string, string][]
  specs: SpecGroup[]
}

export interface Review {
  id: number
  author: string
  date: string
  rating: number
  title: string
  body: string
  likes: number
  bought: boolean
  pros?: string[]
  cons?: string[]
}

export interface Question {
  id: number
  author: string
  date: string
  body: string
  answers: { author: string; body: string; seller?: boolean }[]
}

export interface Post {
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readMinutes: number
  image: string
  body: string[]
}

export interface Story {
  id: number
  title: string
  image: string
  seen?: boolean
}

const img = (id: string, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`

export const IMAGES = {
  headphoneYellow: '1505740420928-5e560c06d30e',
  watchWhite: '1523275335684-37898b6baf30',
  sneakerRed: '1542291026-7eec264c27ff',
  phoneHand: '1511707171634-5f897ff02aa9',
  laptopDesk: '1496181133206-80ce9b88a853',
  cameraInstant: '1526170375885-4d8ecf77b99f',
  smartwatch: '1546868871-7041f2a55e12',
  perfume: '1585386959984-a4155224a1ad',
  laptopSilver: '1593642632823-8f785ba67e45',
  headphoneGrey: '1583394838336-acd977736f90',
  earbudsWhite: '1600294037681-c80b4cb5b434',
  phoneDark: '1610945415295-d9bbf067e59c',
  tablet: '1544244015-0df4b3ffc6b0',
  mouse: '1527864550417-7fd91fc51a46',
  keyboard: '1587829741301-dc798b83add3',
  speaker: '1608043152269-423dbba4e7e1',
  console: '1606813907291-d86efa9b94db',
  earbudsCase: '1572569511254-d8f925fe2cbb',
  laptopPurple: '1517336714731-489689fd1ca8',
  headphoneVintage: '1484704849700-f032a568e944',
  phoneApps: '1598327105666-5b89351aff97',
  phoneSlim: '1580910051074-3eb694886505',
  phoneColor: '1592899677977-9c10ca588bbd',
  printer: '1612815154858-60aa4c59eaa6',
  watchBlue: '1557438159-51eec7a6c9e8',
  monitorSetup: '1625842268584-8f3296236761',
  laptopGrey: '1588872657578-7efd1f1555ed',
  smartwatchBlack: '1617043786394-f977fa12eddf',
  watchBox: '1491933382434-500287f9b54b',
  tabletDesk: '1561154464-82e9adf32764',
  headphoneWired: '1572536147248-ac59a8abfa4b',
  headphoneBlack: '1618366712010-f4ae9c647dcb',
  laptopDark: '1531297484001-80022131f5a1',
  deskFlatlay: '1519389950473-47ba0277781c',
  setupFlatlay: '1550009158-9ebf69173e03',
  gadgetsFlatlay: '1468495244123-6c6c332eeece',
} as const

export const photo = (key: keyof typeof IMAGES, w = 800) => img(IMAGES[key], w)

export const categories: Category[] = [
  { slug: 'mobile', title: 'گوشی موبایل', en: 'Mobile', icon: 'Smartphone', image: photo('phoneColor', 400), count: 48 },
  { slug: 'laptop', title: 'لپ‌تاپ', en: 'Laptop', icon: 'Laptop', image: photo('laptopSilver', 400), count: 36 },
  { slug: 'tablet', title: 'تبلت', en: 'Tablet', icon: 'Tablet', image: photo('tablet', 400), count: 18 },
  { slug: 'watch', title: 'ساعت هوشمند', en: 'Smart Watch', icon: 'Watch', image: photo('smartwatch', 400), count: 27 },
  { slug: 'audio', title: 'هدفون و هندزفری', en: 'Audio', icon: 'Headphones', image: photo('headphoneYellow', 400), count: 54 },
  { slug: 'speaker', title: 'اسپیکر', en: 'Speaker', icon: 'Speaker', image: photo('speaker', 400), count: 15 },
  { slug: 'camera', title: 'دوربین', en: 'Camera', icon: 'Camera', image: photo('cameraInstant', 400), count: 12 },
  { slug: 'gaming', title: 'کنسول و گیمینگ', en: 'Gaming', icon: 'Gamepad2', image: photo('console', 400), count: 21 },
  { slug: 'accessory', title: 'لوازم جانبی', en: 'Accessories', icon: 'Keyboard', image: photo('keyboard', 400), count: 63 },
  { slug: 'office', title: 'ماشین‌های اداری', en: 'Office', icon: 'Printer', image: photo('printer', 400), count: 9 },
]

export const brands: Brand[] = [
  { slug: 'novatek', title: 'نواتک', en: 'Novatek' },
  { slug: 'aurix', title: 'آئوریکس', en: 'Aurix' },
  { slug: 'sonora', title: 'سونورا', en: 'Sonora' },
  { slug: 'kavir', title: 'کویر', en: 'Kavir' },
  { slug: 'lumen', title: 'لومن', en: 'Lumen' },
  { slug: 'orbit', title: 'اوربیت', en: 'Orbit' },
  { slug: 'pixelo', title: 'پیکسلو', en: 'Pixelo' },
  { slug: 'arvand', title: 'اروند', en: 'Arvand' },
]

const C = {
  black: { name: 'مشکی', hex: '#1f2328' },
  white: { name: 'سفید', hex: '#f4f4f5' },
  silver: { name: 'نقره‌ای', hex: '#c9ccd1' },
  blue: { name: 'آبی', hex: '#3b6fd8' },
  green: { name: 'سبز', hex: '#5aa37a' },
  red: { name: 'قرمز', hex: '#d64545' },
  gold: { name: 'طلایی', hex: '#d8b26e' },
  purple: { name: 'بنفش', hex: '#8b6bd6' },
  yellow: { name: 'زرد', hex: '#e9c94a' },
}

type Seed = [
  slug: string,
  title: string,
  en: string,
  category: string,
  brand: string,
  price: number,
  oldPrice: number | 0,
  rating: number,
  reviewCount: number,
  images: (keyof typeof IMAGES)[],
  colors: ProductColor[],
  tags: Product['tags'],
  features: [string, string][],
]

const seeds: Seed[] = [
  ['nova-x9-pro', 'گوشی موبایل نواتک X9 Pro ظرفیت ۲۵۶ گیگابایت رم ۱۲ گیگ', 'Novatek X9 Pro 256GB', 'mobile', 'novatek', 48_900_000, 52_400_000, 4.8, 214, ['phoneColor', 'phoneApps', 'phoneDark'], [C.blue, C.black, C.silver], ['bestseller', 'special'], [['حافظه', '۲۵۶ گیگابایت'], ['رم', '۱۲ گیگابایت'], ['دوربین', '۲۰۰ مگاپیکسل'], ['باتری', '۵۰۰۰ میلی‌آمپر']]],
  ['nova-x9', 'گوشی موبایل نواتک X9 دو سیم‌کارت ظرفیت ۱۲۸ گیگابایت', 'Novatek X9 128GB', 'mobile', 'novatek', 32_500_000, 0, 4.6, 168, ['phoneApps', 'phoneColor'], [C.green, C.black], ['new', 'popular'], [['حافظه', '۱۲۸ گیگابایت'], ['رم', '۸ گیگابایت'], ['صفحه', '۶.۵ اینچ AMOLED'], ['باتری', '۴۸۰۰ میلی‌آمپر']]],
  ['aurix-one-slim', 'گوشی آئوریکس One Slim نسخه ۵G ظرفیت ۵۱۲ گیگ', 'Aurix One Slim 5G', 'mobile', 'aurix', 61_200_000, 64_000_000, 4.9, 97, ['phoneSlim', 'phoneDark'], [C.silver, C.gold, C.black], ['new', 'special'], [['حافظه', '۵۱۲ گیگابایت'], ['رم', '۱۶ گیگابایت'], ['ضخامت', '۵.۸ میلی‌متر'], ['شارژ', '۸۰ وات']]],
  ['pixelo-lite', 'گوشی پیکسلو Lite ظرفیت ۱۲۸ گیگ رنگ مشکی', 'Pixelo Lite 128GB', 'mobile', 'pixelo', 14_890_000, 15_900_000, 4.2, 302, ['phoneDark', 'phoneHand'], [C.black, C.blue], ['bestseller'], [['حافظه', '۱۲۸ گیگابایت'], ['رم', '۶ گیگابایت'], ['دوربین', '۵۰ مگاپیکسل'], ['باتری', '۶۰۰۰ میلی‌آمپر']]],
  ['lumen-book-air-14', 'لپ‌تاپ لومن Book Air ۱۴ اینچ رم ۱۶ گیگ SSD ۵۱۲', 'Lumen Book Air 14', 'laptop', 'lumen', 89_400_000, 94_000_000, 4.7, 88, ['laptopSilver', 'laptopDesk', 'laptopGrey'], [C.silver, C.gold], ['bestseller', 'special'], [['پردازنده', 'L3 هشت هسته'], ['رم', '۱۶ گیگابایت'], ['حافظه', '۵۱۲ گیگ SSD'], ['وزن', '۱.۲ کیلوگرم']]],
  ['lumen-book-pro-16', 'لپ‌تاپ لومن Book Pro ۱۶ اینچ رم ۳۲ گیگ SSD یک ترابایت', 'Lumen Book Pro 16', 'laptop', 'lumen', 184_000_000, 0, 4.9, 41, ['laptopPurple', 'laptopDark', 'laptopSilver'], [C.black, C.silver], ['new'], [['پردازنده', 'L3 Max'], ['رم', '۳۲ گیگابایت'], ['حافظه', '۱ ترابایت SSD'], ['صفحه', '۱۶.۲ اینچ ۱۲۰ هرتز']]],
  ['orbit-creator-15', 'لپ‌تاپ اوربیت Creator ۱۵ گرافیک ۸ گیگ', 'Orbit Creator 15', 'laptop', 'orbit', 112_500_000, 119_000_000, 4.5, 63, ['laptopGrey', 'laptopDark'], [C.black], ['special', 'popular'], [['پردازنده', 'Core Ultra 7'], ['گرافیک', '۸ گیگابایت'], ['رم', '۲۴ گیگابایت'], ['صفحه', '۱۵.۶ اینچ OLED']]],
  ['kavir-note-13', 'لپ‌تاپ کویر Note ۱۳ اینچ دانشجویی', 'Kavir Note 13', 'laptop', 'kavir', 38_700_000, 0, 4.1, 129, ['laptopDesk', 'laptopGrey'], [C.silver, C.blue], ['popular'], [['پردازنده', 'Ryzen 5'], ['رم', '۸ گیگابایت'], ['حافظه', '۲۵۶ گیگ SSD'], ['باتری', '۱۰ ساعت']]],
  ['novatek-tab-s', 'تبلت نواتک Tab S ۱۱ اینچ ظرفیت ۲۵۶ گیگ', 'Novatek Tab S 11"', 'tablet', 'novatek', 42_300_000, 45_000_000, 4.6, 75, ['tablet', 'tabletDesk'], [C.silver, C.black], ['special'], [['صفحه', '۱۱ اینچ ۱۲۰ هرتز'], ['حافظه', '۲۵۶ گیگابایت'], ['قلم', 'پشتیبانی می‌کند'], ['باتری', '۸۰۰۰ میلی‌آمپر']]],
  ['pixelo-pad-mini', 'تبلت پیکسلو Pad Mini ۸.۷ اینچ', 'Pixelo Pad Mini', 'tablet', 'pixelo', 16_400_000, 0, 4.3, 52, ['tabletDesk', 'tablet'], [C.purple, C.silver], ['new'], [['صفحه', '۸.۷ اینچ'], ['حافظه', '۱۲۸ گیگابایت'], ['وزن', '۳۴۰ گرم'], ['سیم‌کارت', 'دارد']]],
  ['aurix-watch-5', 'ساعت هوشمند آئوریکس Watch 5 بدنه آلومینیوم ۴۴ میلی‌متر', 'Aurix Watch 5 44mm', 'watch', 'aurix', 18_900_000, 21_000_000, 4.7, 188, ['smartwatch', 'smartwatchBlack', 'watchBox'], [C.black, C.silver, C.gold], ['bestseller', 'special'], [['صفحه', 'AMOLED همیشه روشن'], ['ضد آب', '۵ ATM'], ['GPS', 'دوفرکانسه'], ['باتری', '۳ روز']]],
  ['orbit-fit-band', 'مچ‌بند هوشمند اوربیت Fit Band 3', 'Orbit Fit Band 3', 'watch', 'orbit', 3_450_000, 3_900_000, 4.4, 410, ['watchWhite', 'watchBlue'], [C.white, C.black, C.blue], ['popular', 'special'], [['سنسور', 'ضربان قلب و اکسیژن'], ['ضد آب', '۵ ATM'], ['باتری', '۱۴ روز'], ['وزن', '۲۵ گرم']]],
  ['kavir-classic-watch', 'ساعت هوشمند کویر Classic بند چرمی', 'Kavir Classic', 'watch', 'kavir', 9_800_000, 0, 4.2, 66, ['watchBlue', 'watchWhite'], [C.blue, C.black], ['new'], [['صفحه', 'دایره‌ای ۱.۴ اینچ'], ['بند', 'چرم طبیعی'], ['تماس', 'بلوتوث'], ['باتری', '۷ روز']]],
  ['sonora-buds-pro-2', 'هندزفری بی‌سیم سونورا Buds Pro 2 با حذف نویز فعال', 'Sonora Buds Pro 2', 'audio', 'sonora', 7_490_000, 8_200_000, 4.8, 536, ['earbudsCase', 'earbudsWhite'], [C.white, C.black], ['bestseller', 'special'], [['حذف نویز', 'فعال ANC'], ['باتری', '۳۰ ساعت با کیس'], ['اتصال', 'بلوتوث ۵.۳'], ['ضد آب', 'IPX4']]],
  ['sonora-studio-max', 'هدفون سونورا Studio Max روگوشی بی‌سیم', 'Sonora Studio Max', 'audio', 'sonora', 14_200_000, 0, 4.9, 143, ['headphoneYellow', 'headphoneBlack', 'headphoneGrey'], [C.yellow, C.black, C.silver], ['bestseller', 'popular'], [['نوع', 'روگوشی'], ['حذف نویز', 'هوشمند'], ['باتری', '۴۰ ساعت'], ['درایور', '۴۰ میلی‌متر']]],
  ['arvand-retro-hp', 'هدفون اروند Retro سیمی استودیویی', 'Arvand Retro', 'audio', 'arvand', 2_890_000, 3_300_000, 4.3, 92, ['headphoneVintage', 'headphoneWired'], [C.silver, C.gold], ['special'], [['نوع', 'سیمی'], ['امپدانس', '۳۲ اهم'], ['کابل', '۱.۵ متر'], ['وزن', '۲۴۰ گرم']]],
  ['novatek-air-buds', 'هندزفری نواتک Air Buds لایت', 'Novatek Air Buds', 'audio', 'novatek', 1_990_000, 0, 4.0, 612, ['earbudsWhite', 'earbudsCase'], [C.white], ['popular', 'new'], [['باتری', '۲۰ ساعت با کیس'], ['اتصال', 'بلوتوث ۵.۲'], ['میکروفون', 'دوگانه'], ['ضد آب', 'IPX5']]],
  ['sonora-boom-go', 'اسپیکر بلوتوثی سونورا Boom Go ضد آب', 'Sonora Boom Go', 'speaker', 'sonora', 4_650_000, 5_100_000, 4.6, 207, ['speaker'], [C.black, C.blue, C.red], ['bestseller', 'special'], [['توان', '۳۰ وات'], ['ضد آب', 'IP67'], ['باتری', '۱۶ ساعت'], ['اتصال', 'بلوتوث و AUX']]],
  ['pixelo-snap-cam', 'دوربین چاپ سریع پیکسلو Snap', 'Pixelo Snap Instant', 'camera', 'pixelo', 6_200_000, 0, 4.5, 58, ['cameraInstant'], [C.white, C.blue], ['new', 'popular'], [['نوع', 'چاپ سریع'], ['فلاش', 'خودکار'], ['لنز', '۶۰ میلی‌متر'], ['باتری', '۱۵ پک فیلم']]],
  ['orbit-play-x', 'کنسول بازی اوربیت Play X نسخه دیسک‌خور ۱ ترابایت', 'Orbit Play X 1TB', 'gaming', 'orbit', 39_800_000, 42_500_000, 4.9, 321, ['console'], [C.white], ['bestseller', 'special'], [['حافظه', '۱ ترابایت SSD'], ['خروجی', '4K ۱۲۰ فریم'], ['درایو', 'دیسک'], ['دسته', 'یک عدد']]],
  ['kavir-mech-k2', 'کیبورد مکانیکال کویر K2 بی‌سیم', 'Kavir Mech K2', 'accessory', 'kavir', 3_150_000, 3_600_000, 4.6, 178, ['keyboard', 'setupFlatlay'], [C.white, C.black], ['special', 'popular'], [['سوییچ', 'قرمز خطی'], ['اتصال', 'بلوتوث و USB-C'], ['نور', 'RGB'], ['باتری', '۴۰۰۰ میلی‌آمپر']]],
  ['kavir-glide-mouse', 'ماوس بی‌سیم کویر Glide ارگونومیک', 'Kavir Glide', 'accessory', 'kavir', 1_240_000, 0, 4.4, 241, ['mouse'], [C.black, C.silver], ['popular'], [['DPI', '۴۰۰۰'], ['اتصال', 'بلوتوث'], ['باتری', '۷۰ روز'], ['دکمه', '۶ عدد']]],
  ['lumen-view-27', 'مانیتور لومن View ۲۷ اینچ 4K', 'Lumen View 27 4K', 'accessory', 'lumen', 24_600_000, 26_900_000, 4.7, 64, ['monitorSetup'], [C.black], ['special'], [['اندازه', '۲۷ اینچ'], ['رزولوشن', '4K UHD'], ['نرخ نوسازی', '۱۴۴ هرتز'], ['پنل', 'IPS']]],
  ['arvand-jet-200', 'پرینتر چندکاره اروند Jet 200 وای‌فای', 'Arvand Jet 200', 'office', 'arvand', 11_300_000, 0, 4.1, 33, ['printer'], [C.white], ['new'], [['نوع', 'جوهرافشان رنگی'], ['کاربرد', 'چاپ، اسکن، کپی'], ['اتصال', 'وای‌فای'], ['سرعت', '۲۰ برگ در دقیقه']]],
]

const shortText = (title: string) =>
  `${title} با طراحی چشم‌نواز، کیفیت ساخت بالا و گارانتی معتبر، انتخابی مطمئن برای استفاده روزمره است. این محصول با تجربه کاربری روان و مصرف انرژی بهینه، نیازهای شما را به بهترین شکل پاسخ می‌دهد.`

export const products: Product[] = seeds.map((s, i) => {
  const [slug, title, en, category, brand, price, oldPrice, rating, reviewCount, imgs, colors, tags, features] = s
  return {
    id: i + 1,
    slug,
    title,
    en,
    category,
    brand,
    price,
    oldPrice: oldPrice || undefined,
    rating,
    reviewCount,
    image: photo(imgs[0], 600),
    images: imgs.map((k) => photo(k, 1000)),
    colors,
    stock: (i * 7) % 11 === 0 ? 2 : 5 + ((i * 13) % 40),
    tags,
    soldPercent: 30 + ((i * 17) % 65),
    short: shortText(title),
    features,
    specs: [
      { title: 'مشخصات کلی', items: [['برند', brands.find((b) => b.slug === brand)?.title ?? brand], ['مدل', en], ['کشور سازنده', 'چین'], ['گارانتی', '۱۸ ماه گارانتی شرکتی']] },
      { title: 'ویژگی‌های اصلی', items: features },
      { title: 'سایر مشخصات', items: [['ابعاد بسته‌بندی', '۲۰ × ۱۵ × ۸ سانتی‌متر'], ['اقلام همراه', 'دفترچه راهنما، کابل شارژ'], ['وضعیت', 'نو، آکبند']] },
    ],
  }
})

export const reviews: Review[] = [
  { id: 1, author: 'مریم ک.', date: '۱۲ آذر ۱۴۰۵', rating: 5, title: 'دقیقاً همونی که می‌خواستم', body: 'بسته‌بندی عالی بود و یک روزه رسید. کیفیت ساخت فوق‌العاده‌ست و از خریدم کاملاً راضی‌ام.', likes: 24, bought: true, pros: ['کیفیت ساخت', 'ارسال سریع'], cons: [] },
  { id: 2, author: 'علی ر.', date: '۸ آذر ۱۴۰۵', rating: 4, title: 'ارزش خرید داره', body: 'نسبت به قیمتش واقعاً خوبه. فقط کاش رنگ‌بندی بیشتری داشت.', likes: 11, bought: true, pros: ['قیمت مناسب'], cons: ['تنوع رنگ کم'] },
  { id: 3, author: 'نگار م.', date: '۲ آذر ۱۴۰۵', rating: 5, title: 'پشتیبانی عالی', body: 'یه سوال داشتم که پشتیبانی خیلی سریع جواب داد. محصول هم اصل و آکبند بود.', likes: 8, bought: true },
  { id: 4, author: 'کاربر مهمان', date: '۲۸ آبان ۱۴۰۵', rating: 3, title: 'معمولی', body: 'بد نیست ولی انتظار بیشتری داشتم. باتریش کمی زودتر از چیزی که گفته بودن تموم میشه.', likes: 3, bought: false, cons: ['عمر باتری'] },
]

export const questions: Question[] = [
  { id: 1, author: 'حسین', date: '۱۰ آذر ۱۴۰۵', body: 'آیا این محصول رجیستر شده است؟', answers: [{ author: 'فروشگاه', body: 'بله، تمامی کالاها رجیستر شده و دارای کد رهگیری هستند.', seller: true }] },
  { id: 2, author: 'سارا', date: '۵ آذر ۱۴۰۵', body: 'شارژر داخل جعبه هست؟', answers: [{ author: 'فروشگاه', body: 'کابل شارژ همراه محصول است اما آداپتور جداگانه فروخته می‌شود.', seller: true }, { author: 'رضا', body: 'من خریدم فقط کابل داشت.' }] },
]

export const posts: Post[] = [
  { slug: 'buying-guide-phone-2026', title: 'راهنمای خرید گوشی در سال ۱۴۰۵؛ کدام مدل برای شما مناسب است؟', excerpt: 'از بودجه تا دوربین و باتری؛ هر آنچه پیش از خرید گوشی جدید باید بدانید را در این راهنما مرور کرده‌ایم.', category: 'راهنمای خرید', author: 'تیم تحریریه', date: '۱۴ آذر ۱۴۰۵', readMinutes: 7, image: photo('phoneHand', 1200), body: [] },
  { slug: 'anc-explained', title: 'حذف نویز فعال چطور کار می‌کند؟', excerpt: 'فناوری ANC در هدفون‌ها چگونه صدای محیط را خنثی می‌کند و آیا برای سلامت گوش ضرر دارد؟', category: 'تکنولوژی', author: 'سپیده ا.', date: '۱۱ آذر ۱۴۰۵', readMinutes: 4, image: photo('headphoneBlack', 1200), body: [] },
  { slug: 'laptop-for-students', title: 'بهترین لپ‌تاپ‌های دانشجویی با بودجه محدود', excerpt: 'لپ‌تاپ‌هایی که هم سبک‌اند، هم باتری خوبی دارند و هم جیب شما را خالی نمی‌کنند.', category: 'راهنمای خرید', author: 'امیر ح.', date: '۶ آذر ۱۴۰۵', readMinutes: 6, image: photo('laptopDesk', 1200), body: [] },
  { slug: 'smartwatch-health', title: 'ساعت‌های هوشمند و پایش سلامت؛ چقدر می‌شود به آن‌ها اعتماد کرد؟', excerpt: 'سنسورهای ضربان قلب، اکسیژن خون و خواب در ساعت‌های امروزی چقدر دقیق هستند؟', category: 'سلامت دیجیتال', author: 'تیم تحریریه', date: '۲ آذر ۱۴۰۵', readMinutes: 5, image: photo('smartwatchBlack', 1200), body: [] },
  { slug: 'desk-setup-ideas', title: '۱۰ ایده برای چیدمان میز کار حرفه‌ای', excerpt: 'با چند تغییر ساده در نور، مانیتور و لوازم جانبی، میز کارتان را به فضایی الهام‌بخش تبدیل کنید.', category: 'سبک زندگی', author: 'نیلوفر ص.', date: '۲۷ آبان ۱۴۰۵', readMinutes: 8, image: photo('setupFlatlay', 1200), body: [] },
  { slug: 'console-generation', title: 'نسل جدید کنسول‌ها؛ آیا زمان ارتقا رسیده است؟', excerpt: 'نگاهی به عملکرد، کتابخانه بازی‌ها و ارزش خرید کنسول‌های نسل فعلی.', category: 'گیمینگ', author: 'امیر ح.', date: '۲۰ آبان ۱۴۰۵', readMinutes: 5, image: photo('console', 1200), body: [] },
]

const lorem = [
  'انتخاب یک محصول دیجیتال در بازار امروز، با وجود تنوع بی‌شمار مدل‌ها و قیمت‌ها، می‌تواند کار ساده‌ای نباشد. در این مقاله تلاش کرده‌ایم با نگاهی کاربردی، مهم‌ترین نکاتی را که هنگام خرید باید در نظر بگیرید مرور کنیم.',
  'اولین قدم، مشخص کردن نیاز واقعی شماست. آیا بیشتر از دوربین استفاده می‌کنید یا عمر باتری برایتان اولویت دارد؟ پاسخ به این سوال، دامنه انتخاب‌ها را به‌شدت محدود و تصمیم‌گیری را آسان‌تر می‌کند.',
  'نکته دوم، توجه به خدمات پس از فروش و گارانتی است. محصولی که گارانتی معتبر داشته باشد، در طول زمان هزینه‌های کمتری روی دست شما می‌گذارد و خیالتان را از بابت خرابی‌های احتمالی راحت می‌کند.',
  'در نهایت، نظرات کاربران دیگر را جدی بگیرید. تجربه کسانی که پیش از شما محصول را خریده‌اند، معمولاً نکاتی را روشن می‌کند که در هیچ برگه مشخصاتی پیدا نمی‌شود.',
]
posts.forEach((p) => (p.body = lorem))

export const stories: Story[] = [
  { id: 1, title: 'تخفیف‌های آذر', image: photo('gadgetsFlatlay', 300) },
  { id: 2, title: 'ساعت هوشمند', image: photo('smartwatch', 300) },
  { id: 3, title: 'جعبه‌گشایی', image: photo('phoneColor', 300) },
  { id: 4, title: 'گیمینگ', image: photo('console', 300) },
  { id: 5, title: 'هدفون', image: photo('headphoneYellow', 300), seen: true },
  { id: 6, title: 'میز کار', image: photo('setupFlatlay', 300), seen: true },
  { id: 7, title: 'دوربین', image: photo('cameraInstant', 300) },
  { id: 8, title: 'لپ‌تاپ', image: photo('laptopPurple', 300), seen: true },
  { id: 9, title: 'اسپیکر', image: photo('speaker', 300) },
  { id: 10, title: 'تبلت', image: photo('tablet', 300) },
]

export interface Order {
  id: string
  date: string
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total: number
  items: { productId: number; qty: number }[]
  address: string
  tracking?: string
}

export const orderStatus: Record<Order['status'], { label: string; tone: string }> = {
  processing: { label: 'در حال پردازش', tone: 'amber' },
  shipped: { label: 'ارسال شده', tone: 'blue' },
  delivered: { label: 'تحویل شده', tone: 'green' },
  cancelled: { label: 'لغو شده', tone: 'red' },
}

export const orders: Order[] = [
  { id: 'TK-140512', date: '۱۵ آذر ۱۴۰۵', status: 'processing', total: 56_390_000, items: [{ productId: 1, qty: 1 }, { productId: 14, qty: 1 }], address: 'تهران، خیابان ولیعصر، کوچه نسترن، پلاک ۱۲' },
  { id: 'TK-140488', date: '۲ آذر ۱۴۰۵', status: 'shipped', total: 18_900_000, items: [{ productId: 11, qty: 1 }], address: 'تهران، خیابان ولیعصر، کوچه نسترن، پلاک ۱۲', tracking: '۴۵۸۸۲۱۹۰۳۳' },
  { id: 'TK-140391', date: '۱۸ آبان ۱۴۰۵', status: 'delivered', total: 4_390_000, items: [{ productId: 22, qty: 1 }, { productId: 21, qty: 1 }], address: 'اصفهان، خیابان چهارباغ، ساختمان آسمان' },
  { id: 'TK-140207', date: '۳ مهر ۱۴۰۵', status: 'cancelled', total: 39_800_000, items: [{ productId: 20, qty: 1 }], address: 'تهران، خیابان ولیعصر، کوچه نسترن، پلاک ۱۲' },
]

export const addresses = [
  { id: 1, title: 'خانه', receiver: 'کاربر نمونه', phone: '۰۹۱۲۰۰۰۰۰۰۰', city: 'تهران', line: 'خیابان ولیعصر، کوچه نسترن، پلاک ۱۲، واحد ۴', postal: '۱۴۱۵۶۷۸۹۰۱', default: true },
  { id: 2, title: 'محل کار', receiver: 'کاربر نمونه', phone: '۰۹۱۲۰۰۰۰۰۰۰', city: 'اصفهان', line: 'خیابان چهارباغ، ساختمان آسمان، طبقه ۳', postal: '۸۱۴۶۵۴۳۲۱۰', default: false },
]

export const faqs = [
  { q: 'ارسال سفارش چقدر طول می‌کشد؟', a: 'سفارش‌های تهران معمولاً ظرف ۲۴ ساعت و سایر شهرها بین ۲ تا ۴ روز کاری تحویل داده می‌شوند.' },
  { q: 'آیا امکان مرجوع کردن کالا وجود دارد؟', a: 'بله، تا ۷ روز پس از تحویل در صورتی که کالا آسیب ندیده و بسته‌بندی آن سالم باشد، امکان بازگشت وجه وجود دارد.' },
  { q: 'روش‌های پرداخت چیست؟', a: 'پرداخت آنلاین با تمام کارت‌های عضو شتاب، پرداخت اقساطی و پرداخت در محل (برای تهران) امکان‌پذیر است.' },
  { q: 'کالاها گارانتی دارند؟', a: 'تمام کالاها اصل و دارای گارانتی معتبر شرکتی هستند. نام گارانتی در صفحه هر محصول درج شده است.' },
  { q: 'هزینه ارسال چقدر است؟', a: 'برای سفارش‌های بالای ۵ میلیون تومان ارسال رایگان است. در غیر این صورت هزینه بر اساس شهر مقصد محاسبه می‌شود.' },
  { q: 'چطور سفارشم را پیگیری کنم؟', a: 'از بخش «سفارش‌های من» در حساب کاربری می‌توانید وضعیت و کد رهگیری مرسوله را ببینید.' },
]

export const shippingMethods = [
  { id: 'express', title: 'ارسال اکسپرس', desc: 'تحویل امروز (فقط تهران)', price: 120_000, icon: 'Zap' },
  { id: 'standard', title: 'پست پیشتاز', desc: '۲ تا ۴ روز کاری', price: 65_000, icon: 'Truck' },
  { id: 'pickup', title: 'تحویل حضوری', desc: 'از انبار مرکزی فروشگاه', price: 0, icon: 'Store' },
]

export const paymentMethods = [
  { id: 'online', title: 'پرداخت اینترنتی', desc: 'با تمام کارت‌های عضو شتاب', icon: 'CreditCard' },
  { id: 'wallet', title: 'کیف پول', desc: 'موجودی: ۲٬۴۰۰٬۰۰۰ تومان', icon: 'Wallet' },
  { id: 'installment', title: 'خرید اقساطی', desc: '۴ قسط بدون کارمزد', icon: 'Receipt' },
  { id: 'cod', title: 'پرداخت در محل', desc: 'فقط برای تهران', icon: 'Package' },
]

export const FREE_SHIPPING_THRESHOLD = 5_000_000

// ---- helpers ---------------------------------------------------------------

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const getProductById = (id: number) => products.find((p) => p.id === id)
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)
export const getBrand = (slug: string) => brands.find((b) => b.slug === slug)
export const getPost = (slug: string) => posts.find((p) => p.slug === slug)
export const byTag = (tag: Product['tags'][number]) => products.filter((p) => p.tags.includes(tag))
export const byCategory = (slug: string) => products.filter((p) => p.category === slug)
export const related = (p: Product, n = 8) =>
  [...products.filter((x) => x.id !== p.id && x.category === p.category), ...products.filter((x) => x.id !== p.id && x.category !== p.category)].slice(0, n)

export type SortKey = 'newest' | 'bestseller' | 'cheap' | 'expensive' | 'discount' | 'rating'
export const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'newest', label: 'جدیدترین' },
  { key: 'bestseller', label: 'پرفروش‌ترین' },
  { key: 'rating', label: 'محبوب‌ترین' },
  { key: 'cheap', label: 'ارزان‌ترین' },
  { key: 'expensive', label: 'گران‌ترین' },
  { key: 'discount', label: 'بیشترین تخفیف' },
]

export interface ShopFilters {
  q?: string
  category?: string
  brands?: string[]
  min?: number
  max?: number
  inStock?: boolean
  discounted?: boolean
  sort?: SortKey
}

export function filterProducts(f: ShopFilters): Product[] {
  const q = f.q?.trim()
  let list = products.filter((p) => {
    if (q && !p.title.includes(q) && !p.en.toLowerCase().includes(q.toLowerCase())) return false
    if (f.category && p.category !== f.category) return false
    if (f.brands?.length && !f.brands.includes(p.brand)) return false
    if (f.min && p.price < f.min) return false
    if (f.max && p.price > f.max) return false
    if (f.inStock && p.stock <= 0) return false
    if (f.discounted && !p.oldPrice) return false
    return true
  })
  const sorters: Record<SortKey, (a: Product, b: Product) => number> = {
    newest: (a, b) => Number(b.tags.includes('new')) - Number(a.tags.includes('new')) || b.id - a.id,
    bestseller: (a, b) => b.reviewCount - a.reviewCount,
    rating: (a, b) => b.rating - a.rating,
    cheap: (a, b) => a.price - b.price,
    expensive: (a, b) => b.price - a.price,
    discount: (a, b) => discountPercent(b.price, b.oldPrice) - discountPercent(a.price, a.oldPrice),
  }
  list = [...list].sort(sorters[f.sort ?? 'newest'])
  return list
}

export const PRICE_MAX = Math.max(...products.map((p) => p.price))
