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
    { key: 'title', label: 'عنوان', type: 'text' },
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
    title: 'سوالات متداول',
    text: 'پاسخ پرسش‌های پرتکرار دربارهٔ ثبت سفارش، پرداخت، ارسال و بازگشت کالا؛ اگر جوابتان را پیدا نکردید با ما تماس بگیرید.',
    allLabel: 'همه',
    initialGroup: 'shipping',
    groups: [
      { id: 'order', label: 'ثبت سفارش', icon: 'bag' },
      { id: 'payment', label: 'پرداخت', icon: 'card' },
      { id: 'shipping', label: 'ارسال', icon: 'van' },
      { id: 'return', label: 'بازگشت کالا', icon: 'box' },
    ],
    items: [
      { group: 'order', question: 'چطور سفارش ثبت کنم؟', answer: 'کالا را به سبد خرید اضافه کنید، روی «ادامه و ثبت سفارش» بزنید و اطلاعات گیرنده، روش ارسال و پرداخت را وارد کنید. کد رهگیری بلافاصله پیامک می‌شود.' },
      { group: 'order', question: 'برای خرید باید ثبت‌نام کنم؟', answer: 'خیر؛ کافی است شمارهٔ موبایل خود را وارد کنید. با کد یک‌بارمصرف وارد می‌شوید و سفارش‌هایتان در حسابتان ذخیره می‌شود.' },
      { group: 'order', question: 'کالاها اصل هستند؟', answer: 'بله؛ همهٔ کالاها از نمایندگی‌های رسمی تهیه می‌شوند و با گارانتی معتبر و فاکتور رسمی ارسال می‌شوند.' },
      { group: 'order', question: 'قبل از خرید قطعات، سازگاری را بررسی می‌کنید؟', answer: 'بله؛ فهرست قطعات یا مدل سیستم خود را در فرم مشاوره بفرستید تا کارشناسان ما سازگاری سوکت، پاور و ابعاد کیس را رایگان بررسی کنند.' },
      { group: 'payment', question: 'چه روش‌های پرداختی دارید؟', answer: 'پرداخت اینترنتی با همهٔ کارت‌های عضو شتاب، و پرداخت در محل (کارت‌خوان) برای ارسال با پیک در تهران.' },
      { group: 'payment', question: 'امکان خرید اقساطی هست؟', answer: 'برای سبدهای بالای ۱۰ میلیون تومان می‌توانید هنگام پرداخت گزینهٔ اقساط را انتخاب کنید و در ۴ تا ۱۲ قسط بپردازید.' },
      { group: 'shipping', question: 'سفارش من چند روزه می‌رسد؟', answer: 'سفارش‌های تهران با پیک اکسپرس همان روز و سایر شهرها ۱ تا ۳ روز کاری با پست پیشتاز تحویل می‌شوند.' },
      { group: 'shipping', question: 'هزینهٔ ارسال چقدر است؟', answer: 'ارسال سفارش‌های بالای ۵ میلیون تومان رایگان است؛ برای بقیه هزینه هنگام ثبت سفارش نمایش داده می‌شود.' },
      { group: 'shipping', question: 'می‌توانم سفارش را حضوری تحویل بگیرم؟', answer: 'بله؛ گزینهٔ «تحویل حضوری» را انتخاب کنید و پس از پیامک آماده‌بودن سفارش به فروشگاه مراجعه کنید.' },
      { group: 'return', question: 'شرایط بازگشت کالا چیست؟', answer: 'تا ۷ روز پس از تحویل، کالای استفاده‌نشده با بسته‌بندی کامل را می‌توانید بازگردانید. قطعاتی که پلمپ آن‌ها باز شده، پس از تست سلامت در واحد فنی پذیرفته می‌شوند.' },
      { group: 'return', question: 'اگر کالا آسیب‌دیده برسد چه کنم؟', answer: 'تا ۲۴ ساعت پس از تحویل با پشتیبانی تماس بگیرید؛ کالا بدون هزینه تعویض می‌شود.' },
      { group: 'return', question: 'وجه کالای مرجوعی کی برمی‌گردد؟', answer: 'پس از بررسی کالا در انبار، حداکثر ظرف ۳ روز کاری مبلغ به کارت شما واریز می‌شود.' },
    ],
  },
})
