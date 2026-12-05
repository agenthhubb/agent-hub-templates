import type { CatalogData, Product } from '@templates/core'
import { posts } from './posts'

/** Demo store data. A live store replaces this with its own catalogue. */

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString()
const images = (id: string) => [`/media/products/${id}-front.svg`, `/media/products/${id}-angle.svg`, `/media/products/${id}-side.svg`]

const LOREM =
  'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد. در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد وزمان مورد نیاز شامل حروفچینی دستاوردهای اصلی و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.'

const product = (p: Omit<Product, 'images' | 'description'> & Partial<Pick<Product, 'description'>>): Product => ({
  images: images(p.id),
  description: LOREM,
  ...p,
})

export const catalog: CatalogData = {
  categories: [
    { id: 'c-sun', slug: 'sunglasses', title: 'عینک آفتابی', image: '/media/categories/sunglasses.svg' },
    { id: 'c-eye', slug: 'eyeglasses', title: 'عینک طبی', image: '/media/categories/eyeglasses.svg' },
    { id: 'c-contact', slug: 'contact-lenses', title: 'لنز چشم', image: '/media/categories/lenses.svg' },
    { id: 'c-lens', slug: 'lenses', title: 'عدسی عینک', image: '/media/categories/lens.svg' },
    { id: 'c-acc', slug: 'accessories', title: 'اکسسوری و لوازم جانبی', image: '/media/categories/accessories.svg' },
  ],
  products: [
    // the four cards of the design, in its order (right → left)
    product({ id: 'p4', slug: 'sunglasses-1', title: 'نام محصول عینک آفتابی شماره یک دسته بندی', price: 2_150_000, compareAtPrice: 2_800_000, categoryId: 'c-sun', brandId: 'b2', tags: ['bestseller', 'new'], inStock: false, rating: 4.6 }),
    product({ id: 'p3', slug: 'sunglasses-2', title: 'نام محصول عینک آفتابی شماره دو دسته بندی', price: 2_150_000, compareAtPrice: 2_800_000, categoryId: 'c-sun', brandId: 'b1', tags: ['bestseller', 'new', 'sale'], inStock: true, rating: 4.8 }),
    product({ id: 'p2', slug: 'sunglasses-3', title: 'نام محصول عینک آفتابی شماره سه', price: 2_150_000, compareAtPrice: 2_800_000, categoryId: 'c-sun', brandId: 'b3', tags: ['bestseller', 'new'], inStock: false, rating: 4.7 }),
    product({ id: 'p1', slug: 'sunglasses-4', title: 'نام محصول عینک آفتابی شماره چهار دسته بندی', price: 2_150_000, compareAtPrice: 2_800_000, categoryId: 'c-sun', brandId: 'b4', tags: ['bestseller', 'new', 'sale'], inStock: true, rating: 4.9 }),
    product({ id: 'p6', slug: 'luna-round', title: 'عینک آفتابی گرد فریم طلایی مدل لونا', price: 1_890_000, compareAtPrice: 2_350_000, categoryId: 'c-sun', brandId: 'b5', tags: ['bestseller', 'sale'], inStock: true, rating: 4.5 }),
    product({ id: 'p5', slug: 'rosa-cat-eye', title: 'عینک آفتابی گربه‌ای قرمز مدل رزا', price: 2_460_000, compareAtPrice: 2_990_000, categoryId: 'c-sun', brandId: 'b6', tags: ['sale'], inStock: true, rating: 4.6 }),
    product({ id: 'p7', slug: 'sky-aviator', title: 'عینک آفتابی خلبانی طلایی مدل اسکای', price: 3_250_000, categoryId: 'c-sun', brandId: 'b3', tags: ['new'], inStock: true, rating: 4.7 }),
    product({ id: 'p8', slug: 'bloom-crystal', title: 'عینک آفتابی فریم شفاف صورتی مدل بلوم', price: 1_750_000, compareAtPrice: 2_100_000, categoryId: 'c-sun', brandId: 'b7', tags: ['new', 'sale'], inStock: true, rating: 4.4 }),
    product({ id: 'p9', slug: 'classic-round-optical', title: 'فریم عینک طبی گرد مشکی مدل کلاسیک', price: 1_480_000, categoryId: 'c-eye', brandId: 'b8', tags: ['bestseller'], inStock: true, rating: 4.8 }),
    product({ id: 'p10', slug: 'havana-optical', title: 'فریم عینک طبی مستطیلی هاوانا', price: 1_620_000, compareAtPrice: 1_950_000, categoryId: 'c-eye', brandId: 'b1', tags: ['sale'], inStock: true, rating: 4.6 }),
  ],
  reviews: [
    { id: 'r1', author: 'محمد نوری', avatar: '/media/avatars/a1.svg', role: 'خریدار عینک پورش', text: 'کیفیت بسته بندی و تایم ارسال و پشتیبانی آی شاپ فوق العاده بود و من خیلی راضیم. دفعات بعد حتما اولویت اولم با آی شاپ هست.', rating: 4.8, date: daysAgo(2), productId: 'p1' },
    { id: 'r2', author: 'آرمان زمانیان', avatar: '/media/avatars/a2.svg', role: 'خریدار عینک خلبانی', text: 'بهترین سایت عینک کشور با اختلاف آی شاپ 🔥 بترکونید مثل همیشه', rating: 4.5, date: daysAgo(5), productId: 'p1' },
    { id: 'r3', author: 'سارا محمدی', avatar: '/media/avatars/a3.svg', role: 'خریدار لنز رنگی', text: 'لنزها دقیقا همون رنگی بود که توی عکس دیدم و بسته‌بندی خیلی شیک بود. ممنون از راهنمایی کارشناس‌ها.', rating: 5, date: daysAgo(9) },
    { id: 'r4', author: 'نیما رضایی', avatar: '/media/avatars/a4.svg', role: 'خریدار عینک طبی', text: 'معاینه چشم خیلی دقیق بود و عینکم دو روزه آماده شد. فریم‌ها هم تنوع خیلی خوبی داشتن.', rating: 4.9, date: daysAgo(14) },
    { id: 'r5', author: 'مهسا کریمی', avatar: '/media/avatars/a5.svg', role: 'خریدار عینک آفتابی', text: 'سفارش رو صبح ثبت کردم و فرداش دستم رسید. عینک کاملا اصل بود و کارت ضمانت داشت.', rating: 4.7, date: daysAgo(20) },
    { id: 'r6', author: 'علی احمدی', avatar: '/media/avatars/a6.svg', role: 'خریدار اکسسوری', text: 'جلد و بند عینک رو گرفتم، کیفیتش از چیزی که فکر می‌کردم بهتر بود. قیمت‌ها هم منصفانه است.', rating: 4.6, date: daysAgo(31) },
  ],
  posts,
  brands: [
    { id: 'b1', name: 'Lumière' },
    { id: 'b2', name: 'Solano' },
    { id: 'b3', name: 'VISTARA' },
    { id: 'b4', name: 'Ocelle' },
    { id: 'b5', name: 'Norde' },
    { id: 'b6', name: 'Aurum' },
    { id: 'b7', name: 'Bellavue' },
    { id: 'b8', name: 'Kirsa' },
  ],
}
