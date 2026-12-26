import type { PhotoName } from './photos'

/** One ready-made site: its look, a hero layout and the sections under it. Drawn by components/demo/DemoSite.vue. */
export interface DemoSpec {
  slug: string
  brand: string
  title: string
  kind: string
  look: { bg: string; ink: string; card: string; main: string; on: string; round: number }
  nav: 'bar' | 'pill' | 'center' | 'side'
  menu: string[]
  hero: { layout: 'ribbon' | 'frame' | 'arch' | 'booking' | 'cover' | 'terminal' | 'mosaic' | 'editorial' | 'poster' | 'product' | 'shelf'; over?: string; title: string; text: string; cta: string; photos: PhotoName[] }
  sections: DemoSection[]
}
export type DemoSection =
  | { type: 'stats'; items: Array<[value: string, label: string]> }
  | { type: 'services'; title: string; items: Array<[icon: string, title: string, text: string]> }
  | { type: 'about'; title: string; text: string; photo: PhotoName; points: string[]; flip?: boolean }
  | { type: 'gallery'; title: string; photos: PhotoName[] }
  | { type: 'products'; title: string; items: Array<[photo: PhotoName, name: string, price: string]> }
  | { type: 'steps'; title: string; items: Array<[title: string, text: string]> }
  | { type: 'timeline'; title: string; items: Array<[year: string, title: string, place: string]> }
  | { type: 'articles'; title: string; items: Array<[photo: PhotoName, title: string, meta: string]> }
  | { type: 'quote'; text: string; by: string }
  | { type: 'band'; title: string; cta: string }

export const demos: DemoSpec[] = [
  {
    slug: 'sazeh', brand: 'سازهٔ البرز', title: 'شرکت ساختمانی', kind: 'شرکتی', nav: 'bar', menu: ['پروژه‌ها', 'خدمات', 'مراحل کار', 'تماس'],
    look: { bg: '#ffffff', ink: '#16233f', card: '#f2f4f8', main: '#ffc42e', on: '#16233f', round: 0 },
    hero: { layout: 'ribbon', over: 'از سال ۱۳۸۲', title: 'اسکلت، نما، کلید در دست', text: 'ساختمان شما را از خاک‌برداری تا تحویل با یک تیم ثابت می‌سازیم.', cta: 'درخواست بازدید', photos: ['towers', 'worker'] },
    sections: [
      { type: 'stats', items: [['۱۴۰', 'پروژهٔ تحویل‌شده'], ['۲۲', 'سال سابقه'], ['۸۵', 'نیروی ثابت'], ['۶', 'شهر']] },
      { type: 'services', title: 'چه کارهایی می‌کنیم', items: [['ruler', 'محاسبه و نقشه', 'سازه، تأسیسات و نقشهٔ اجرایی'], ['hammer', 'اجرای اسکلت', 'بتنی و فلزی، با گزارش هفتگی'], ['building', 'نما و نازک‌کاری', 'سنگ، آجر و سرامیک خشک']] },
      { type: 'gallery', title: 'پروژه‌های در حال ساخت', photos: ['site', 'worker', 'plans', 'facade', 'towers', 'white'] },
      { type: 'steps', title: 'مراحل کار', items: [['بازدید', 'زمین را می‌بینیم'], ['برآورد', 'قیمت مکتوب می‌دهیم'], ['اجرا', 'هر هفته گزارش'], ['تحویل', 'با ضمانت سازه']] },
      { type: 'band', title: 'زمین دارید؟ یک بازدید بگذاریم.', cta: 'تماس با دفتر' },
    ],
  },
  {
    slug: 'barnevis', brand: 'رها.dev', title: 'رزومهٔ برنامه‌نویس', kind: 'شخصی', nav: 'pill', menu: ['کارها', 'سابقه', 'یادداشت‌ها'],
    look: { bg: '#0d0f0c', ink: '#eef3e6', card: '#171b14', main: '#c6f24e', on: '#10140a', round: 18 },
    hero: { layout: 'terminal', over: 'برنامه‌نویس فرانت‌اند', title: 'رابط‌هایی که سر وقت باز می‌شوند', text: 'هفت سال است محصول وب می‌سازم؛ بیشتر با Vue و TypeScript.', cta: 'دیدن کارها', photos: ['code'] },
    sections: [
      { type: 'stats', items: [['۷', 'سال کار'], ['۳۴', 'پروژه'], ['۱٫۲ ثانیه', 'میانگین باز شدن'], ['۹', 'ابزار متن‌باز']] },
      { type: 'gallery', title: 'کارهای منتخب', photos: ['desk', 'team', 'code'] },
      { type: 'timeline', title: 'سابقه', items: [['۱۴۰۲ تا امروز', 'سرپرست فرانت‌اند', 'یک شرکت بیمه'], ['۱۳۹۹ تا ۱۴۰۲', 'توسعه‌دهندهٔ ارشد', 'فروشگاه اینترنتی'], ['۱۳۹۷ تا ۱۳۹۹', 'توسعه‌دهنده', 'استودیوی طراحی']] },
      { type: 'quote', text: 'کد را طوری می‌نویسد که نفر بعدی هم بتواند با آن کار کند.', by: 'مدیر محصول پیشین' },
    ],
  },
  {
    slug: 'golkhaneh', brand: 'گلخانه', title: 'فروشگاه گل و گیاه', kind: 'فروشگاهی', nav: 'center', menu: ['گیاهان', 'گلدان', 'نگهداری'],
    look: { bg: '#f5f7ef', ink: '#1f3327', card: '#ffffff', main: '#3e7d4f', on: '#ffffff', round: 26 },
    hero: { layout: 'product', over: 'تازه از گلخانه', title: 'ساکولنت سبز با گلدان', text: 'کم‌آب، کوچک و مناسب پنجره‌ای که آفتاب مستقیم ندارد.', cta: 'خرید، ۲۴۰٬۰۰۰ تومان', photos: ['succulent', 'cactus', 'pots'] },
    sections: [
      { type: 'products', title: 'پرفروش‌ها', items: [['succulent', 'ساکولنت سبز', '۲۴۰٬۰۰۰'], ['cactus', 'کاکتوس گلدار', '۱۸۵٬۰۰۰'], ['pots', 'ست سه گلدان', '۳۹۰٬۰۰۰'], ['soil', 'خاک آماده', '۷۵٬۰۰۰']] },
      { type: 'services', title: 'با هر گیاه می‌فرستیم', items: [['leaf', 'برگهٔ نگهداری', 'آب، نور و خاک همان گیاه'], ['truck', 'بسته‌بندی ایستاده', 'ریشه و خاک جابه‌جا نمی‌شود'], ['support', 'یک ماه راهنمایی', 'عکس بفرستید، جواب می‌دهیم']] },
      { type: 'articles', title: 'یادداشت‌های گلخانه', items: [['soil', 'کی گلدان را عوض کنیم؟', '۴ دقیقه'], ['pots', 'سه گیاه برای اتاق کم‌نور', '۳ دقیقه'], ['cactus', 'کاکتوس چرا نرم می‌شود؟', '۲ دقیقه']] },
    ],
  },
  {
    slug: 'namaa', brand: 'نما', title: 'دفتر معماری', kind: 'شرکتی', nav: 'bar', menu: ['پروژه‌ها', 'دفتر', 'گفت‌وگو'],
    look: { bg: '#f4f4f2', ink: '#141414', card: '#e9e9e5', main: '#141414', on: '#ffffff', round: 0 },
    hero: { layout: 'frame', over: '۰۱ / خانهٔ سفید', title: 'نما', text: 'معماری مسکونی و فرهنگی در تهران و اصفهان', cta: 'دیدن پروژه', photos: ['white'] },
    sections: [
      { type: 'about', title: 'نور، پیش از دیوار', text: 'هر پروژه با مدل نور همان زمین شروع می‌شود. پلان بعد از آن می‌آید.', photo: 'hall', points: ['طراحی', 'نظارت', 'بازسازی'] },
      { type: 'gallery', title: 'پروژه‌ها', photos: ['facade', 'glass', 'towers', 'white', 'hall', 'plans'] },
      { type: 'quote', text: 'خانه را طوری چیدند که چراغ تا غروب خاموش می‌ماند.', by: 'کارفرمای خانهٔ سفید' },
      { type: 'band', title: 'از زمین‌تان بگویید', cta: 'شروع گفت‌وگو' },
    ],
  },
  {
    slug: 'mobile-yar', brand: 'موبایل‌یار', title: 'فروش و تعمیر موبایل', kind: 'فروشگاهی', nav: 'pill', menu: ['گوشی', 'تعمیرات', 'پیگیری', 'شعبه‌ها'],
    look: { bg: '#ffffff', ink: '#26211e', card: '#f5f3f1', main: '#f0652b', on: '#ffffff', round: 20 },
    hero: { layout: 'product', over: 'تعمیر در همان روز', title: 'گوشی را صبح بدهید، عصر بگیرید', text: 'قطعهٔ اصلی، قیمت پیش از شروع کار و شش ماه ضمانت.', cta: 'ثبت تعمیر', photos: ['phoneBack', 'phoneFront', 'phoneNight'] },
    sections: [
      { type: 'stats', items: [['۹۸٪', 'رضایت مشتری'], ['۲۵', 'سال سابقه'], ['۴ ساعت', 'میانگین تعمیر'], ['۳', 'شعبه']] },
      { type: 'services', title: 'خدمات تعمیر', items: [['mobile', 'تعویض صفحه', 'اصلی یا درجه‌یک، با تست رنگ'], ['zap', 'باتری', 'در نیم ساعت، جلوی خودتان'], ['wrench', 'برد و آب‌خوردگی', 'بررسی رایگان پیش از قیمت']] },
      { type: 'products', title: 'گوشی‌های موجود', items: [['phonePair', 'دوقلوی مشکی', '۳۸٬۹۰۰٬۰۰۰'], ['phoneFront', 'مدل نقره‌ای', '۲۹٬۵۰۰٬۰۰۰'], ['phoneNight', 'مدل قرمز', '۳۳٬۲۰۰٬۰۰۰'], ['phoneBack', 'مدل خاکستری', '۴۱٬۰۰۰٬۰۰۰']] },
      { type: 'band', title: 'گوشی پیش ماست؟ شمارهٔ پذیرش را بزنید.', cta: 'پیگیری تعمیر' },
    ],
  },
  {
    slug: 'akkas', brand: 'نیما.', title: 'نمونه‌کار عکاس', kind: 'شخصی', nav: 'side', menu: ['عکس‌ها', 'چاپ', 'کارگاه', 'تماس'],
    look: { bg: '#101112', ink: '#f2f0ec', card: '#1b1c1e', main: '#f2f0ec', on: '#101112', round: 4 },
    hero: { layout: 'mosaic', over: 'عکاس طبیعت', title: 'کوه، پیش از بیدار شدن آدم‌ها', text: 'هر سال یک مجموعه، هر عکس پنج نسخهٔ چاپی.', cta: 'مجموعهٔ ۱۴۰۵', photos: ['peaks', 'valley', 'hills', 'shore'] },
    sections: [
      { type: 'gallery', title: 'مجموعهٔ مه', photos: ['valley', 'hills', 'peaks', 'shore', 'prints', 'lens'] },
      { type: 'about', title: 'چاپ با امضا', text: 'روی کاغذ پنبه‌ای، در قاب چوب راش. تاریخ و شمارهٔ نسخه پشت قاب نوشته می‌شود.', photo: 'prints', points: ['۳۰×۴۰', '۵۰×۷۰', '۷۰×۱۰۰'], flip: true },
      { type: 'steps', title: 'کارگاه‌ها', items: [['نور صبح', 'دو روز در کلاردشت'], ['چاپ خانگی', 'یک روز در تهران'], ['ویرایش', 'چهار جلسهٔ آنلاین']] },
    ],
  },
  {
    slug: 'dandan', brand: 'کلینیک مینا', title: 'کلینیک دندان‌پزشکی', kind: 'شرکتی', nav: 'bar', menu: ['درمان‌ها', 'پزشکان', 'نوبت'],
    look: { bg: '#f3fafa', ink: '#103b44', card: '#ffffff', main: '#1fa7a0', on: '#ffffff', round: 24 },
    hero: { layout: 'booking', over: 'امروز تا ساعت ۲۱ باز است', title: 'دندان‌پزشکی، بدون عجله', text: 'برای هر بیمار یک ساعت کامل وقت می‌گذاریم و قیمت را پیش از کار می‌گوییم.', cta: 'گرفتن نوبت', photos: ['clinic'] },
    sections: [
      { type: 'services', title: 'درمان‌ها', items: [['smile', 'ایمپلنت', 'همراه با عکس سه‌بعدی'], ['shield', 'عصب‌کشی', 'در یک جلسه، زیر میکروسکوپ'], ['star', 'لمینت', 'نمونهٔ آزمایشی پیش از تراش']] },
      { type: 'about', title: 'بار اول چه می‌شود؟', text: 'معاینه، عکس و یک برگهٔ درمان با قیمت. تصمیم را در خانه بگیرید.', photo: 'dentist', points: ['بدون پیش‌پرداخت', 'اقساط شش‌ماهه', 'پارکینگ'] },
      { type: 'stats', items: [['۱۲', 'پزشک'], ['۶۰ دقیقه', 'وقت هر بیمار'], ['۵ سال', 'ضمانت ایمپلنت'], ['۷', 'روز هفته']] },
      { type: 'quote', text: 'اولین بار بود که کسی توضیح داد قرار است چه کار کند.', by: 'بیمار کلینیک' },
    ],
  },
  {
    slug: 'seda', brand: 'صدا', title: 'فروشگاه هدفون', kind: 'فروشگاهی', nav: 'center', menu: ['هدفون', 'مشخصات', 'آزمایش'],
    look: { bg: '#ffd21f', ink: '#17150b', card: '#fff0ab', main: '#17150b', on: '#ffd21f', round: 30 },
    hero: { layout: 'product', over: 'بی‌سیم', title: 'سی ساعت موسیقی، یک بار شارژ', text: 'حذف نویز فعال و بالشتک‌هایی که عوض می‌شوند.', cta: 'سفارش با ارسال رایگان', photos: ['headYellow', 'headTan', 'headGrey'] },
    sections: [
      { type: 'products', title: 'همهٔ مدل‌ها', items: [['headTan', 'مدل کرم', '۶٬۴۰۰٬۰۰۰'], ['headGrey', 'مدل خاکستری', '۵٬۹۰۰٬۰۰۰'], ['buds', 'توگوشی', '۳٬۲۰۰٬۰۰۰'], ['headWired', 'مدل سیم‌دار', '۲٬۱۰۰٬۰۰۰']] },
      { type: 'stats', items: [['۳۰ ساعت', 'پخش پیوسته'], ['۲۵۰ گرم', 'وزن'], ['۱۰ دقیقه', 'شارژ برای ۴ ساعت'], ['۲ سال', 'ضمانت']] },
      { type: 'band', title: 'یک هفته گوش بدهید؛ نپسندیدید، پس بدهید.', cta: 'شرایط آزمایش' },
    ],
  },
  {
    slug: 'vakil', brand: 'دفتر دادآور', title: 'دفتر وکالت', kind: 'شرکتی', nav: 'center', menu: ['حوزه‌ها', 'وکیل‌ها', 'مشاوره'],
    look: { bg: '#10231e', ink: '#f1ece0', card: '#17302a', main: '#cda662', on: '#1c1508', round: 2 },
    hero: { layout: 'cover', over: 'دعاوی ملکی و خانواده', title: 'پیش از امضا، با وکیل بخوانید', text: 'جلسهٔ اول نیم ساعت است و نتیجه‌اش یک نظر مکتوب.', cta: 'تعیین وقت', photos: ['lawbooks'] },
    sections: [
      { type: 'services', title: 'حوزه‌های کار', items: [['home', 'ملک', 'خرید، سرقفلی، الزام به سند'], ['users', 'خانواده', 'توافق، حضانت، ارث'], ['file', 'قرارداد', 'تنظیم و بازبینی']] },
      { type: 'about', title: 'اول می‌گوییم ارزش شکایت دارد یا نه', text: 'مدارک را می‌خوانیم و احتمال، زمان و هزینه را روی کاغذ می‌آوریم.', photo: 'justice', points: ['نظر مکتوب', 'هزینهٔ ثابت', 'محرمانه'], flip: true },
      { type: 'steps', title: 'روند پرونده', items: [['خواندن مدارک', 'سه روز'], ['نظر مکتوب', 'یک برگ'], ['ثبت', 'با امضای شما'], ['گزارش', 'پس از هر جلسه']] },
    ],
  },
  {
    slug: 'morabi', brand: 'تمرین با سام', title: 'مربی بدن‌سازی', kind: 'شخصی', nav: 'bar', menu: ['برنامه‌ها', 'نتیجه‌ها', 'شروع'],
    look: { bg: '#0b0b0d', ink: '#f6f3f1', card: '#18181b', main: '#ff3d2e', on: '#ffffff', round: 6 },
    hero: { layout: 'poster', over: 'دوازده هفته', title: 'قوی‌تر از شنبهٔ قبل', text: 'سه جلسه در هفته، برنامهٔ غذایی ساده و یک تماس آخر هر هفته.', cta: 'گرفتن برنامه', photos: ['lift'] },
    sections: [
      { type: 'stats', items: [['۲۱۰', 'شاگرد'], ['۱۲ هفته', 'هر دوره'], ['۳', 'جلسه در هفته'], ['۴٫۹', 'امتیاز']] },
      { type: 'services', title: 'برنامه‌ها', items: [['gym', 'قدرت', 'هالتر، سه روز در هفته'], ['heart', 'چربی‌سوزی', 'ترکیب وزنه و دویدن'], ['home', 'در خانه', 'با یک جفت دمبل']] },
      { type: 'gallery', title: 'از باشگاه', photos: ['gym', 'mat', 'lift'] },
      { type: 'band', title: 'هفتهٔ اول رایگان است.', cta: 'ثبت‌نام' },
    ],
  },
  {
    slug: 'khaneh', brand: 'خانهٔ دوم', title: 'دکوراسیون داخلی', kind: 'شرکتی', nav: 'center', menu: ['خانه‌ها', 'خدمات', 'فروشگاه', 'مجله'],
    look: { bg: '#f6f0e7', ink: '#3b2f26', card: '#ffffff', main: '#a4643b', on: '#ffffff', round: 14 },
    hero: { layout: 'arch', over: 'طراحی و اجرای داخلی', title: 'خانه‌ای که در آن می‌شود نشست', text: 'با مبل و فرش خودتان شروع می‌کنیم و فقط چیزی را عوض می‌کنیم که لازم است.', cta: 'یک اتاق را بفرستید', photos: ['living', 'chair'] },
    sections: [
      { type: 'gallery', title: 'خانه‌های تازه', photos: ['lounge', 'chair', 'living', 'sofa', 'hall', 'glass'] },
      { type: 'steps', title: 'چطور کار می‌کنیم', items: [['عکس و اندازه', 'از گوشی خودتان'], ['دو طرح', 'با قیمت'], ['خرید', 'همراه شما'], ['چیدمان', 'در یک روز']] },
      { type: 'products', title: 'از فروشگاه', items: [['sofa', 'مبل سه‌نفره', '۴۲٬۰۰۰٬۰۰۰'], ['chair', 'صندلی زرد', '۹٬۸۰۰٬۰۰۰'], ['pots', 'گلدان سفالی', '۵۲۰٬۰۰۰'], ['lounge', 'ست نشیمن', '۷۸٬۰۰۰٬۰۰۰']] },
    ],
  },
  {
    slug: 'nevisandeh', brand: 'دفترچه', title: 'سایت نویسنده', kind: 'شخصی', nav: 'center', menu: ['یادداشت‌ها', 'کتاب‌ها', 'دربارهٔ من'],
    look: { bg: '#fbf8f1', ink: '#25211b', card: '#f1ebdd', main: '#b3341f', on: '#ffffff', round: 0 },
    hero: { layout: 'editorial', over: 'یادداشت این هفته', title: 'نامه‌هایی که پست نشدند', text: 'دربارهٔ جعبه‌ای که ته کمد پدربزرگ پیدا شد و هیچ‌کس نشانی گیرنده‌ها را نمی‌دانست.', cta: 'ادامهٔ یادداشت', photos: ['pen'] },
    sections: [
      { type: 'articles', title: 'یادداشت‌ها', items: [['writing', 'صبح‌ها چرا بهتر می‌نویسم', '۶ دقیقه'], ['notebook', 'دفتری که پر نمی‌شود', '۴ دقیقه'], ['openbook', 'خواندن با صدای بلند', '۵ دقیقه']] },
      { type: 'about', title: 'کتاب تازه', text: 'یازده داستان کوتاه دربارهٔ آدم‌هایی که اسباب‌کشی می‌کنند.', photo: 'stack', points: ['۱۶۸ صفحه', 'چاپ سوم'] },
      { type: 'quote', text: 'جمله‌ها کوتاه‌اند، ولی آدم را نگه می‌دارند.', by: 'از یک نقد' },
    ],
  },
  {
    slug: 'ghahveh', brand: 'دان', title: 'کافه و فروش قهوه', kind: 'فروشگاهی', nav: 'pill', menu: ['قهوه‌ها', 'اشتراک', 'کافه'],
    look: { bg: '#1c1310', ink: '#f7ebdf', card: '#2a1d18', main: '#e39a55', on: '#22130a', round: 16 },
    hero: { layout: 'cover', over: 'برشت شنبه‌ها، ارسال یکشنبه‌ها', title: 'قهوه‌ای که هنوز بوی برشت می‌دهد', text: 'دانه را هفته‌ای یک بار برشته می‌کنیم و همان هفته می‌فرستیم.', cta: 'انتخاب قهوه', photos: ['beans'] },
    sections: [
      { type: 'products', title: 'این هفته', items: [['beans', 'اتیوپی، روشن', '۴۸۰٬۰۰۰'], ['latte', 'ترکیب خانگی', '۳۹۰٬۰۰۰'], ['cups', 'برزیل، تیره', '۴۲۰٬۰۰۰'], ['beans', 'بدون کافئین', '۵۱۰٬۰۰۰']] },
      { type: 'about', title: 'اشتراک ماهانه', text: 'هر ماه یک قهوهٔ تازه، با کارتی که می‌گوید چطور دم کنید. هر وقت خواستید قطع کنید.', photo: 'latte', points: ['۲۵۰ گرم', 'آسیاب دلخواه'] },
      { type: 'gallery', title: 'کافهٔ خیابان بهار', photos: ['cups', 'latte', 'beans'] },
    ],
  },
  {
    slug: 'safar', brand: 'کوچ', title: 'آژانس مسافرتی', kind: 'شرکتی', nav: 'bar', menu: ['تورها', 'ویزا', 'مجله', 'تماس'],
    look: { bg: '#ffffff', ink: '#14304a', card: '#eef5fa', main: '#ff6f52', on: '#ffffff', round: 22 },
    hero: { layout: 'cover', over: 'تورهای بهار', title: 'با گروه کوچک، بی‌عجله', text: 'حداکثر دوازده نفر، با راهنمای فارسی‌زبان و یک روز آزاد در هر شهر.', cta: 'دیدن تورها', photos: ['canal'] },
    sections: [
      { type: 'articles', title: 'سفرهای پیش رو', items: [['paris', 'پاریس، شش شب', 'فروردین'], ['rome', 'رم و فلورانس', 'اردیبهشت'], ['budapest', 'بوداپست، پنج شب', 'خرداد']] },
      { type: 'services', title: 'پیش از پرواز', items: [['file', 'ویزا', 'پرونده را ما آماده می‌کنیم'], ['shield', 'بیمه', 'همراه هر تور'], ['phone', 'تماس ۲۴ ساعته', 'در طول سفر']] },
      { type: 'gallery', title: 'از سفرهای قبل', photos: ['village', 'harbour', 'canal'] },
      { type: 'band', title: 'تاریخ‌ها را زودتر بدانید', cta: 'عضویت در خبرنامه' },
    ],
  },
  {
    slug: 'ashpaz', brand: 'سفرهٔ لیلا', title: 'سایت آشپز', kind: 'شخصی', nav: 'pill', menu: ['دستورها', 'کلاس‌ها', 'سفارش'],
    look: { bg: '#fff7f0', ink: '#3a1d14', card: '#ffffff', main: '#d9482b', on: '#ffffff', round: 28 },
    hero: { layout: 'arch', over: 'آشپزی خانگی', title: 'غذای جمعه، بدون استرس', text: 'دستورهایی با مواد همان سوپر سر کوچه و زمان واقعی پخت.', cta: 'دستور امروز', photos: ['salad', 'plate'] },
    sections: [
      { type: 'articles', title: 'دستورهای محبوب', items: [['salad', 'سالاد گرم با نخود', '۲۵ دقیقه'], ['plate', 'ماهی با سبزیجات', '۴۰ دقیقه'], ['kitchen', 'نان تابه‌ای', '۳۰ دقیقه']] },
      { type: 'about', title: 'کلاس در آشپزخانهٔ من', text: 'شش نفر، سه غذا و یک ناهار طولانی. جمعه‌ها از ساعت ده.', photo: 'kitchen', points: ['ظرفیت ۶ نفر', 'دفترچهٔ دستورها'], flip: true },
      { type: 'quote', text: 'اولین باری بود که برنجم وا نرفت.', by: 'شرکت‌کنندهٔ کلاس' },
    ],
  },
  {
    slug: 'ketab', brand: 'کتاب‌فروشی ورق', title: 'کتاب‌فروشی آنلاین', kind: 'فروشگاهی', nav: 'bar', menu: ['تازه‌ها', 'داستان', 'کودک', 'دست‌دوم'],
    look: { bg: '#f7f5fb', ink: '#251c3d', card: '#ffffff', main: '#5a3fc0', on: '#ffffff', round: 12 },
    hero: { layout: 'shelf', over: 'هجده هزار عنوان', title: 'امشب چه بخوانیم؟', text: 'اسم کتاب، نویسنده یا حال‌وهوایی را که می‌خواهید بنویسید.', cta: 'جست‌وجو', photos: ['library', 'stack', 'novel', 'openbook'] },
    sections: [
      { type: 'products', title: 'تازه رسیده‌ها', items: [['novel', 'مجموعهٔ شعر', '۱۸۵٬۰۰۰'], ['stack', 'بستهٔ پنج رمان', '۸۹۰٬۰۰۰'], ['notebook', 'دفتر یادداشت', '۱۲۰٬۰۰۰'], ['openbook', 'جستارهای کوتاه', '۲۱۰٬۰۰۰']] },
      { type: 'services', title: 'به‌جز فروش', items: [['book', 'خرید دست‌دوم', 'کتاب‌هایتان را قیمت می‌گذاریم'], ['calendar', 'جمع‌خوانی', 'سه‌شنبه‌ها، ساعت شش'], ['truck', 'ارسال با پست', 'بالای ۵۰۰ هزار رایگان']] },
      { type: 'about', title: 'فروشگاه خیابان انقلاب', text: 'دو طبقه، یک میز بزرگ و چایی که همیشه دم است.', photo: 'shelves', points: ['۱۰ تا ۲۱', 'جمعه‌ها باز'] },
    ],
  },
]
export const findDemo = (slug: unknown) => demos.find((d) => d.slug === slug)
