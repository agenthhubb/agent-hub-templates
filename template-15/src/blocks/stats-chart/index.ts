import { defineBlock } from '@templates/core'
import StatsChart from './StatsChart.vue'

export interface StatsChartProps {
  badge: string
  title: string
  text: string
  quote: string
  quoteAuthor: string
  chartTitle: string
  chartText: string
  bars: Array<{ label: string; value: number; own: boolean }>
}

export default defineBlock<StatsChartProps>({
  type: 'stats-chart',
  label: 'آمار و نمودار',
  description: 'نقل‌قول بلند در کنار نمودار ستونی که با دیده‌شدن رشد می‌کند.',
  category: 'content',
  component: StatsChart,
  settings: { spacing: 'none' },
  fields: [
    { key: 'badge', label: 'برچسب', type: 'text' },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'quote', label: 'متن بلند', type: 'textarea' },
    { key: 'quoteAuthor', label: 'منبع متن', type: 'text' },
    { key: 'chartTitle', label: 'عنوان نمودار', type: 'text' },
    { key: 'chartText', label: 'توضیح نمودار', type: 'text' },
    {
      key: 'bars', label: 'ستون‌ها', type: 'list', itemLabel: 'ستون', maxItems: 5,
      fields: [
        { key: 'label', label: 'نام', type: 'text' },
        { key: 'value', label: 'درصد', type: 'number', min: 0, max: 100 },
        { key: 'own', label: 'ستون برجسته', type: 'boolean' },
      ],
    },
  ],
  defaults: {
    badge: 'به زبان عدد',
    title: 'سبک‌تر برای سایت، **سریع‌تر برای مشتری**',
    text: 'ابزارک نوگپ بعد از خود صفحه بار می‌شود و مشتری هیچ‌وقت منتظر باز شدن آن نمی‌ماند.',
    quote: 'مشتری به ابزار گفتگو فکر نمی‌کند؛ فقط می‌خواهد زود جواب بگیرد.\n\nبرای همین ابزارک نوگپ را از اول نوشتیم: کوچک، بی‌صدا و بدون اثر روی سرعت سایت. تیم شما هم به‌جای جنگیدن با تنظیمات، به گفتگو می‌رسد.',
    quoteAuthor: 'تیم محصول نوگپ',
    chartTitle: 'سهم ابزارک گفتگو از زمان بار شدن صفحه',
    chartText: 'عدد کمتر بهتر است. داده‌ها نمونه‌اند؛ با آمار خودتان عوض کنید.',
    bars: [
      { label: 'نوگپ', value: 17, own: true },
      { label: 'ابزارک الف', value: 74, own: false },
      { label: 'ابزارک ب', value: 86, own: false },
    ],
  },
})
