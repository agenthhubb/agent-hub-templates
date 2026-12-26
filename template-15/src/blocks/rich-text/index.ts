import { defineBlock } from '@templates/core'
import RichTextBlock from './RichTextBlock.vue'

export interface RichTextBlockProps { sections: Array<{ title: string; text: string }> }

export default defineBlock<RichTextBlockProps>({
  type: 'rich-text',
  label: 'متن بلند',
  description: 'بخش‌های عنوان‌دار با فهرست چسبان؛ برای قوانین و معرفی.',
  category: 'content',
  component: RichTextBlock,
  settings: { spacing: 'none' },
  fields: [{ key: 'sections', label: 'بخش‌ها', type: 'list', itemLabel: 'بخش', fields: [{ key: 'title', label: 'عنوان', type: 'text' }, { key: 'text', label: 'متن', type: 'textarea', help: 'خط خالی = پاراگراف تازه' }] }],
  defaults: {
    sections: [
      { title: 'پذیرش قوانین', text: 'با ساختن حساب نوگپ این قوانین را می‌پذیرید. این متن نمونه است و باید پیش از انتشار با متن حقوقی کسب‌وکار شما جایگزین شود.' },
      { title: 'حساب کاربری', text: 'هر حساب یک مالک دارد که می‌تواند همکاران را دعوت کند و دسترسی آن‌ها را تغییر دهد.\n\nنگه‌داری از رمز و دستگاه‌های واردشده بر عهدهٔ صاحب حساب است.' },
      { title: 'داده‌ها و حریم خصوصی', text: 'گفتگوها متعلق به شماست. نوگپ آن‌ها را فقط برای ارائهٔ خدمت نگه می‌دارد و به کسی نمی‌فروشد.\n\nهر زمان بخواهید می‌توانید از داده‌ها خروجی بگیرید یا درخواست حذف بدهید.' },
      { title: 'پرداخت و تمدید', text: 'هزینهٔ طرح‌ها در آغاز هر دوره دریافت می‌شود. تا پیش از پایان دوره می‌توانید طرح را عوض یا لغو کنید.' },
      { title: 'تغییر قوانین', text: 'اگر این متن تغییر مهمی کند، پیش از اجرا با ایمیل و داخل پنل خبر می‌دهیم.' },
    ],
  },
})
