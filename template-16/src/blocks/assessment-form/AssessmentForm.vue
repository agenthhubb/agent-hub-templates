<script setup lang="ts">
import { formatDate, toFaDigits } from '@templates/core'
import { computed, nextTick, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import CountryFlag from '@/components/ui/CountryFlag.vue'
import { paths } from '@/content/countries'
import type { AssessmentFormProps } from '.'
import { answerText, dropAnswers, levels, loadAnswers, matchCountries, numeric, otherLanguages, questionsFor, saveAnswers, type Answers } from './questions'

defineProps<AssessmentFormProps>()
const saved = loadAnswers()
const answers = ref<Answers>(saved?.answers ?? {})
const at = ref(saved?.at ?? 0)
const error = ref('')
const sheetOpen = ref(false)
const stage = ref<HTMLElement | null>(null)
const today = formatDate(new Date())

const questions = computed(() => questionsFor(answers.value))
const rows = computed(() => questions.value.map((q) => ({ row: q.row, text: answerText(q, answers.value) })))
const done = computed(() => rows.value.filter((r) => r.text).length)
const finished = computed(() => at.value >= questions.value.length)
const question = computed(() => questions.value[at.value])
const matches = computed(() => (finished.value ? matchCountries(answers.value) : []))
const pathLabel = computed(() => paths.find((p) => p.id === answers.value.goal)?.label ?? '')

function set(key: string, value: string) {
  // the fourth question and the budget options belong to the goal
  if (key === 'goal' && value !== answers.value.goal) for (const k of ['grade', 'experience', 'source', 'budget']) delete answers.value[k]
  if (key === 'other') delete answers.value.otherLevel
  answers.value = { ...answers.value, [key]: value }
  error.value = ''
  saveAnswers(answers.value, at.value)
}
async function go(i: number) {
  at.value = i
  error.value = ''
  sheetOpen.value = false
  saveAnswers(answers.value, i)
  await nextTick()
  stage.value?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
  const top = stage.value?.getBoundingClientRect().top ?? 0
  if (top < 90) stage.value?.scrollIntoView({ block: 'start' })
}
function next() {
  const q = question.value
  if (!q) return
  const value = answers.value[q.id]
  if (q.input) {
    const v = numeric(value)
    if (!value || v < q.input.min || v > q.input.max) {
      error.value = `عددی میان ${toFaDigits(q.input.min)} و ${toFaDigits(q.input.max)} بنویسید.`
      stage.value?.querySelector('input')?.focus()
      return
    }
    set(q.id, String(v))
  } else if (!value) {
    error.value = q.languages ? 'سطح انگلیسی را انتخاب کنید؛ «بلد نیستم» هم جواب است.' : 'یکی از گزینه‌ها را انتخاب کنید.'
    return
  } else if (q.languages && answers.value.other && !answers.value.otherLevel) {
    error.value = `سطح ${answers.value.other} را هم انتخاب کنید.`
    return
  }
  // on to the first question that is still open, so editing a row leads straight back to the result
  const open = rows.value.findIndex((r) => !r.text)
  go(open < 0 ? questions.value.length : open)
}

/* A tap or click moves on by itself; arrow keys only move the choice, so keyboard users press Enter. */
let pointer = false
let waiting: ReturnType<typeof setTimeout> | undefined
function pick(value: string) {
  set(question.value!.id, value)
  if (!pointer) return
  pointer = false
  clearTimeout(waiting)
  waiting = setTimeout(next, 220)
}
function restart() {
  answers.value = {}
  dropAnswers()
  go(0)
}
</script>

<template>
  <section class="inner">
    <div class="grid gap-x-14 lg:grid-cols-[1fr_22rem] lg:grid-rows-[auto_1fr]">
      <div>
        <h1 class="text-[1.5rem] font-black md:text-[1.75rem]">{{ title }}</h1>
        <p v-if="!finished" class="mt-1.5 leading-8 text-ink-muted">{{ text }}</p>

        <!-- phones: one line of progress that opens the sheet -->
        <button type="button" class="mt-4 flex h-13 w-full items-center gap-3 rounded-btn border border-gold-line bg-highlight px-4 text-sm font-bold lg:hidden" :aria-expanded="sheetOpen" aria-controls="assessment-sheet" @click="sheetOpen = !sheetOpen"><AppIcon name="file" class="text-gold-ink" />{{ sheetTitle }}<span class="ms-auto font-normal">{{ toFaDigits(done) }} از ۸ پر شده</span><AppIcon name="chevron-down" :size="18" class="transition-transform" :class="sheetOpen && 'rotate-180'" /></button>

      </div>

      <!-- the sheet: progress, summary and way back in one -->
      <aside id="assessment-sheet" class="self-start lg:sticky lg:top-[calc(var(--header-h)+1.25rem)] lg:col-start-2 lg:row-span-2 lg:row-start-1" :class="sheetOpen ? 'max-lg:mt-3' : 'max-lg:hidden'">
        <div class="relative rounded-[3px] border border-gold-line bg-highlight p-6 pb-7 shadow-card">
          <div class="flex items-center justify-between border-b-2 border-ink pb-3"><div><p class="font-extrabold">{{ sheetTitle }}</p><p class="mt-0.5 text-xs text-ink-muted">{{ today }}</p></div><BrandMark class="h-9 w-auto" /></div>
          <ol>
            <li v-for="(r, i) in rows" :key="i">
              <button type="button" class="flex min-h-12 w-full items-baseline gap-2 border-b border-dotted border-line py-2.5 text-start text-sm transition-colors enabled:hover:text-gold-ink disabled:cursor-default" :disabled="!r.text && i !== at" :aria-current="i === at ? 'step' : undefined" @click="go(i)">
                <span class="w-5 shrink-0 text-ink-muted" :class="i === at && 'font-black !text-gold-ink'">{{ toFaDigits(i + 1) }}</span><span class="shrink-0" :class="i === at ? 'font-extrabold' : 'text-ink-muted'">{{ r.row }}</span>
                <span v-if="r.text" :key="r.text" class="written ms-auto text-end leading-6 font-bold">{{ r.text }}</span><i v-else-if="i === at" class="caret ms-auto h-4 w-0.5 self-center bg-primary" aria-hidden="true" />
              </button>
            </li>
          </ol>
          <svg v-if="finished" viewBox="0 0 120 120" class="stamp pointer-events-none absolute -bottom-4 start-28 size-28 lg:-bottom-12 text-gold-ink" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="60" cy="60" r="55" stroke-width="3" /><circle cx="60" cy="60" r="47" stroke-width="1.2" /><path d="M14 44h92M14 76h92" stroke-width="1.6" /><text x="60" y="68" text-anchor="middle" font-size="24" font-weight="900" fill="currentColor" stroke="none">تکمیل شد</text></svg>
        </div>
      </aside>

      <div ref="stage" class="scroll-mt-28 lg:min-h-[28rem]">
        <form v-if="question" :key="question.id + question.row" class="step mt-9 lg:mt-12" novalidate @submit.prevent="next">
          <p class="text-sm font-bold text-gold-ink">سؤال {{ toFaDigits(at + 1) }} از {{ toFaDigits(questions.length) }}</p>
          <h2 id="q-title" tabindex="-1" class="mt-2 text-balance text-[1.5rem] leading-[1.6] font-extrabold outline-none md:text-[1.75rem]">{{ question.title }}</h2>
          <p id="q-help" class="mt-1.5 leading-8 text-ink-muted">{{ question.help }}</p>

          <div v-if="question.options" class="mt-7 border-t border-line-soft" role="radiogroup" aria-labelledby="q-title" aria-describedby="q-help">
            <label v-for="o in question.options" :key="o.value" class="option flex min-h-15 cursor-pointer items-center gap-4 border-b border-line-soft px-2 py-3 transition-colors hover:bg-highlight md:px-4" @pointerdown="pointer = true" @click="answers[question.id] === o.value && pointer && ($event.target as HTMLElement).tagName !== 'INPUT' && pick(o.value)">
              <input type="radio" :name="question.id" :value="o.value" :checked="answers[question.id] === o.value" class="size-5 shrink-0 accent-gold-ink" @keydown="pointer = false" @change="pick(o.value)" />
              <span class="flex-1"><b class="text-[1.0625rem]">{{ o.label }}</b><small v-if="o.hint" class="mt-0.5 block text-sm text-ink-muted">{{ o.hint }}</small></span>
            </label>
          </div>

          <div v-else-if="question.input" class="mt-7 flex items-baseline gap-3">
            <input :id="`q-${question.id}`" :value="toFaDigits((answers[question.id] ?? '').replace('.', '٫'))" class="w-36 border-0 border-b-2 border-ink bg-transparent pb-1 text-center text-[2.5rem] font-black outline-none focus:border-primary" inputmode="decimal" autocomplete="off" aria-labelledby="q-title" :aria-invalid="error ? 'true' : undefined" aria-describedby="q-help q-error" @input="set(question.id, ($event.target as HTMLInputElement).value)" />
            <span class="text-lg text-ink-muted">{{ question.input.unit }}</span>
          </div>

          <div v-else class="mt-7 grid gap-7">
            <fieldset><legend class="mb-3 font-bold">انگلیسی</legend><div class="grid grid-cols-2 gap-2 sm:grid-cols-4"><label v-for="l in levels" :key="l.value" class="level"><input type="radio" name="english" :value="l.value" :checked="answers.english === l.value" class="peer sr-only" @change="set('english', l.value)" /><span>{{ l.label }}</span></label></div></fieldset>
            <fieldset><legend class="mb-3 font-bold">زبان دیگر <span class="font-normal text-ink-muted">(اگر بلدید)</span></legend><select :value="answers.other ?? ''" class="field-control sm:max-w-60" aria-label="زبان دیگر" @change="set('other', ($event.target as HTMLSelectElement).value)"><option value="">زبان دیگری بلد نیستم</option><option v-for="o in otherLanguages" :key="o">{{ o }}</option></select><div v-if="answers.other" class="mt-2 grid grid-cols-3 gap-2 sm:max-w-lg"><label v-for="l in levels.slice(1)" :key="l.value" class="level"><input type="radio" name="otherLevel" :value="l.value" :checked="answers.otherLevel === l.value" class="peer sr-only" @change="set('otherLevel', l.value)" /><span>{{ l.label }}</span></label></div></fieldset>
          </div>

          <p id="q-error" class="mt-3 min-h-6 text-sm font-medium text-danger" role="alert">{{ error }}</p>
          <div class="mt-4 flex items-center gap-3"><button type="submit" class="flex h-12 items-center gap-2.5 rounded-btn bg-primary px-8 font-bold text-on-primary transition-[filter] hover:brightness-95">{{ at === questions.length - 1 ? 'دیدن نتیجه' : 'ادامه' }}<AppIcon name="arrow-left" /></button><button v-if="at > 0" type="button" class="h-12 rounded-btn px-4 font-medium text-ink-muted hover:text-ink" @click="go(at - 1)">سؤال قبلی</button></div>
        </form>

        <div v-else class="step mt-7">
          <h2 tabindex="-1" class="text-balance text-[1.5rem] leading-[1.6] font-extrabold outline-none md:text-[1.75rem]">{{ resultTitle }}</h2>
          <p class="mt-2 leading-8 text-ink-muted">{{ resultText }}</p>
          <ol class="mt-6 border-t-2 border-ink">
            <li v-for="m in matches" :key="m.country.slug" class="border-b border-line py-6">
              <div class="flex flex-wrap items-center gap-3"><CountryFlag :code="m.country.flag" :size="38" /><h3 class="text-xl font-extrabold">{{ pathLabel }} در {{ m.country.name }}</h3><RouterLink :to="`/countries/${m.country.slug}/${m.path}`" class="group ms-auto inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-gold-ink">راهنمای کامل<AppIcon name="arrow-left" :size="17" class="transition-transform group-hover:-translate-x-1" /></RouterLink></div>
              <div class="mt-3 grid gap-x-8 gap-y-4 text-sm leading-7" :class="m.good.length && m.todo.length ? 'sm:grid-cols-2' : ''">
                <div v-if="m.good.length"><p class="font-bold">به نفع شماست</p><ul class="mt-1"><li v-for="g in m.good" :key="g" class="flex items-start gap-2"><AppIcon name="check" :size="16" :stroke="2.8" class="mt-1.5 text-success" />{{ g }}</li></ul></div>
                <div v-if="m.todo.length"><p class="font-bold">باید رویش کار کنید</p><ul class="mt-1"><li v-for="t in m.todo" :key="t" class="flex items-start gap-2 text-ink-muted"><i class="mt-3.5 h-0.5 w-3 shrink-0 bg-primary" />{{ t }}</li></ul></div>
              </div>
            </li>
          </ol>
          <div class="mt-7 flex flex-wrap items-center gap-3"><BtnLink :to="ctaHref" :label="ctaLabel" icon="calendar" /><button type="button" class="h-12 rounded-btn px-4 font-medium text-ink-muted hover:text-ink" @click="restart">از اول</button></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.step { animation: t16-rise 0.28s ease-out both; }
.option:has(:checked) { background: var(--theme-highlight); }
.option:has(:focus-visible), .level:has(:focus-visible) span { outline: 2px solid var(--t16-gold-ink); outline-offset: -2px; }
.option :focus-visible { outline: none; }
.level { position: relative; }
.level span { display: grid; height: 3rem; place-items: center; border: 1px solid var(--t16-line); border-radius: var(--radius-btn); font-size: 0.9rem; cursor: pointer; transition: border-color 0.15s, background-color 0.15s; }
.level:hover span { border-color: var(--theme-primary); }
.level :checked + span { border-color: var(--theme-primary); background: var(--theme-highlight); font-weight: 700; box-shadow: inset 0 0 0 1px var(--theme-primary); }
.written { animation: t16-fade 0.4s; }
.caret { animation: blink 1.1s steps(2) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.stamp { transform: rotate(-14deg); opacity: 0.8; animation: press 0.35s cubic-bezier(0.2, 1.2, 0.4, 1) both; }
@keyframes press { from { transform: rotate(-4deg) scale(1.7); opacity: 0; } }
</style>
