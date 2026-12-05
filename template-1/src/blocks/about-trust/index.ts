import { defineBlock } from '@templates/core'
import AboutTrust from './AboutTrust.vue'

export interface TrustBadge {
  image: string
  label: string
  /** the seal's official verification link, issued per store */
  href?: string
}

export interface AboutTrustProps {
  text: string
  badges: TrustBadge[]
}

export default defineBlock<AboutTrustProps>({
  type: 'about-trust',
  label: 'درباره و نمادهای اعتماد',
  description: 'متن معرفی فروشگاه با جای نماد اعتماد و مجوزها.',
  category: 'content',
  component: AboutTrust,
  settings: { surface: 'tint', spacing: 'sm' },
  fields: [
    { key: 'text', label: 'متن معرفی', type: 'textarea' },
    {
      key: 'badges',
      label: 'نمادها',
      type: 'list',
      itemLabel: 'نماد',
      maxItems: 4,
      fields: [
        { key: 'image', label: 'تصویر نماد', type: 'image', help: 'تصویر یا کد رسمی نماد را جایگزین کنید' },
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
  ],
  defaults: {
    text: 'تیم تخصصی آی شاپ به منظور فعالیت در زمینه ارائه خدمات بینایی سنجی و ساخت عینک طبی در سال ۱۳۹۶ تاسیس گردید و راه پر فراز و نشیب رشد و پیشرفت در این عرصه را با تجربه و خدمت به همراهی مدیران و متخصصین پیمود. هم‌اکنون این مجموعه شامل ۴ واحد تخصصی بینایی سنجی، فروشگاهی عینک آفتابی، لنز چشم (انواع لنز رنگی یا لنز زیبایی و لنزهای طبی رنگی) و دو واحد کارگاهی با نیروی متخصص برای تعمیر و ارائه خدمات پس از فروش است. مرکز تخصصی لنز و عینک آی شاپ با گرد آوری بهترین برندها و تیمی متعهد، با بالا بردن کیفیت کار و ارائه خدمت به مشتریان، اعتماد آن‌ها را در طول این سال‌ها به همراه داشته است.',
    badges: [
      { image: '/media/trust/seal-1.svg', label: 'نماد اعتماد الکترونیکی' },
      { image: '/media/trust/seal-2.svg', label: 'نشان ساماندهی' },
    ],
  },
})
