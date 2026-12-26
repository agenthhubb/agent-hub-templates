import {
  ArrowLeft, BadgeCheck, BookOpen, Bot, BrainCircuit, Building2, ChartColumn, ChartColumnStacked, Check, ChevronDown, ChevronLeft, ChevronRight,
  Circle, CirclePlay, Clock, CodeXml, Copy, CreditCard, Crown, Dumbbell, FileText, Globe, GraduationCap, Headset, HeartPulse, History, IdCard,
  Landmark, Languages, LifeBuoy, Lock, LogIn, Mail, MapPin, Megaphone, Menu, MessageCircle, MessageCircleMore, Monitor, MousePointerClick,
  Newspaper, Palette, Pause, Phone, Plane, Play, Plus, RadioTower, RefreshCw, Rocket, Search, Send, Server, Settings, ShieldCheck, ShoppingBag,
  Smartphone, Sparkles, Sprout, Star, Store, TrendingDown, TrendingUp, UserPlus, Users, Workflow, X, Zap, Apple, AppWindow, Tablet,
} from 'lucide-vue-next'
import type { Component } from 'vue'

/** Names used by the `icon` fields. */
export const icons: Record<string, Component> = {
  'arrow-left': ArrowLeft, badge: BadgeCheck, book: BookOpen, bot: Bot, brain: BrainCircuit, building: Building2, chart: ChartColumn,
  dashboard: ChartColumnStacked, check: Check, 'chevron-down': ChevronDown, 'chevron-left': ChevronLeft, 'chevron-right': ChevronRight,
  circle: Circle, 'play-circle': CirclePlay, clock: Clock, code: CodeXml, copy: Copy, card: CreditCard, crown: Crown, gym: Dumbbell, form: FileText,
  globe: Globe, education: GraduationCap, headset: Headset, health: HeartPulse, history: History, id: IdCard, bank: Landmark, languages: Languages,
  help: LifeBuoy, lock: Lock, login: LogIn, mail: Mail, pin: MapPin, campaign: Megaphone, menu: Menu, chat: MessageCircle, 'chat-more': MessageCircleMore,
  monitor: Monitor, click: MousePointerClick, news: Newspaper, palette: Palette, pause: Pause, phone: Phone, travel: Plane, play: Play, plus: Plus,
  tower: RadioTower, refresh: RefreshCw, rocket: Rocket, search: Search, send: Send, server: Server, settings: Settings, shield: ShieldCheck,
  bag: ShoppingBag, mobile: Smartphone, sparkles: Sparkles, sprout: Sprout, star: Star, store: Store, 'trend-down': TrendingDown, 'trend-up': TrendingUp,
  'user-plus': UserPlus, users: Users, flow: Workflow, close: X, zap: Zap, apple: Apple, window: AppWindow, tablet: Tablet,
}
