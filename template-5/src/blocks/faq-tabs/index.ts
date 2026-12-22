import { defineBlock } from '@templates/core'
import FaqTabs from './FaqTabs.vue'

export interface FaqGroup {
  id: string
  label: string
  icon: 'bag' | 'van' | 'phone' | 'card' | 'shield-check' | 'box'
}

export interface FaqTabsProps {
  title: string
  text: string
  groups: FaqGroup[]
  allLabel: string
  /** group id selected first; empty = all */
  initialGroup: string
  items: Array<{ question: string; answer: string; group: string }>
}

export default defineBlock<FaqTabsProps>({
  type: 'faq-tabs',
  label: 'سوالات متداول',
  description: 'کاشی‌های موضوع (خرید، ارسال، ارتباط، همه) و آکاردئون پرسش و پاسخ.',
  category: 'content',
  component: FaqTabs,
  settings: { surface: 'tint' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمات **پررنگ** سبز نمایش داده می‌شوند' },
    { key: 'text', label: 'متن', type: 'textarea' },
    {
      key: 'groups',
      label: 'موضوع‌ها',
      type: 'list',
      itemLabel: 'موضوع',
      maxItems: 5,
      fields: [
        { key: 'id', label: 'شناسه', type: 'text' },
        { key: 'label', label: 'عنوان', type: 'text' },
        {
          key: 'icon',
          label: 'آیکون',
          type: 'select',
          options: [
            { label: 'کیف خرید', value: 'bag' },
            { label: 'ون ارسال', value: 'van' },
            { label: 'تلفن', value: 'phone' },
            { label: 'کارت', value: 'card' },
            { label: 'ضمانت', value: 'shield-check' },
            { label: 'جعبه', value: 'box' },
          ],
        },
      ],
    },
    { key: 'allLabel', label: 'عنوان «همه»', type: 'text' },
    { key: 'initialGroup', label: 'موضوع انتخاب‌شده در ابتدا', type: 'text' },
    {
      key: 'items',
      label: 'پرسش‌ها',
      type: 'list',
      itemLabel: 'پرسش',
      fields: [
        { key: 'question', label: 'پرسش', type: 'text' },
        { key: 'answer', label: 'پاسخ', type: 'textarea' },
        { key: 'group', label: 'شناسهٔ موضوع', type: 'text' },
      ],
    },
  ],
  defaults: {
    title: 'سوالات **متداول**',
    text: 'پاسخ پرسش‌های پرتکرار دربارهٔ ثبت سفارش، پرداخت، ارسال و بازگشت کالا؛ اگر جوابتان را پیدا نکردید از داروساز بپرسید.',
    allLabel: 'همه',
    initialGroup: 'order',
    groups: [
      { id: 'order', label: 'ثبت سفارش', icon: 'bag' },
      { id: 'payment', label: 'پرداخت', icon: 'card' },
      { id: 'shipping', label: 'ارسال', icon: 'van' },
      { id: 'return', label: 'بازگشت کالا', icon: 'box' },
    ],
    items: [
      { group: 'order', question: 'چطور سفارش ثبت کنم؟', answer: 'محصول را به سبد خرید اضافه کنید، روی «ادامه و ثبت سفارش» بزنید و اطلاعات گیرنده، روش ارسال و پرداخت را وارد کنید. کد پیگیری بلافاصله برایتان پیامک می‌شود.' },
      { group: 'order', question: 'داروی نسخه‌ای را چطور سفارش بدهم؟', answer: 'از صفحهٔ «خدمات» عکس نسخه یا کد نسخهٔ الکترونیک را بفرستید. داروساز نسخه را بررسی می‌کند و قیمت نهایی، همراه با سهم بیمه، برایتان پیامک می‌شود.' },
      { group: 'order', question: 'محصولات اصل هستند؟', answer: 'بله؛ همهٔ محصولات از شرکت‌های پخش رسمی تهیه می‌شوند و کد اصالت و شناسهٔ رهگیری سازمان غذا و دارو دارند. تاریخ انقضای هر محصول روی صفحهٔ آن درج شده است.' },
      { group: 'order', question: 'پیش از خرید می‌توانم با داروساز مشورت کنم؟', answer: 'بله؛ از فرم «از داروساز بپرسید» یا تلفن داروخانه، هر روز از ۸ صبح تا ۱۲ شب، دربارهٔ دوز مصرف، تداخل دارویی یا انتخاب محصول مشورت بگیرید.' },
      { group: 'payment', question: 'چه روش‌هایی برای پرداخت وجود دارد؟', answer: 'پرداخت اینترنتی با همهٔ کارت‌های عضو شتاب، و در شیراز پرداخت با کارت‌خوان هنگام تحویل امکان‌پذیر است.' },
      { group: 'payment', question: 'سهم بیمه چطور محاسبه می‌شود؟', answer: 'برای نسخه‌های بیمه‌ای، سهم بیمه پس از بررسی نسخه از قیمت کم می‌شود و فقط سهم بیمار را پرداخت می‌کنید. محصولات آرایشی، بهداشتی و مکمل‌ها مشمول بیمه نیستند.' },
      { group: 'payment', question: 'فاکتور رسمی دریافت می‌کنم؟', answer: 'بله؛ فاکتور همراه سفارش ارسال می‌شود و برای بیمه‌های تکمیلی، فاکتور مهرشده و نسخهٔ برابر اصل را هم می‌فرستیم.' },
      { group: 'shipping', question: 'سفارش چقدر طول می‌کشد تا برسد؟', answer: 'سفارش‌های شیراز با پیک در کمتر از سه ساعت و سایر شهرها با پست پیشتاز ظرف ۱ تا ۳ روز کاری تحویل داده می‌شوند.' },
      { group: 'shipping', question: 'هزینهٔ ارسال چقدر است؟', answer: 'هزینهٔ ارسال در صفحهٔ تکمیل سفارش و بر اساس شهر محاسبه می‌شود. ارسال سفارش‌های بالای ۱ میلیون تومان رایگان است.' },
      { group: 'shipping', question: 'داروهای یخچالی چطور ارسال می‌شوند؟', answer: 'داروهای حساس به دما مثل انسولین و برخی واکسن‌ها فقط با پیک داروخانه و در کیف خنک‌کننده ارسال می‌شوند؛ این داروها با پست فرستاده نمی‌شوند.' },
      { group: 'return', question: 'چطور کالا را مرجوع کنم؟', answer: 'تا ۷ روز پس از تحویل، اگر کالا آسیب دیده یا با توضیحات سایت مطابقت ندارد، از بخش پیگیری سفارش درخواست بازگشت ثبت کنید تا پیک ما آن را تحویل بگیرد.' },
      { group: 'return', question: 'چه کالاهایی مرجوع نمی‌شوند؟', answer: 'برای حفظ سلامت همهٔ مشتریان، داروها، محصولات آرایشی و بهداشتیِ باز شده و کالاهای یخچالی پس از تحویل مرجوع نمی‌شوند؛ مگر آنکه ایراد از سوی داروخانه باشد.' },
      { group: 'return', question: 'مبلغ کالای مرجوعی کی برمی‌گردد؟', answer: 'پس از دریافت و بررسی کالا، مبلغ حداکثر ظرف ۴۸ ساعت کاری به کارت پرداخت‌کننده بازگردانده می‌شود.' },
    ],
  },
})
