import {
  ArrowDown, ArrowLeft, ArrowUpLeft, Award, BadgeCheck, BookOpen, Building2, CalendarCheck, Camera, Check, ChevronDown, CirclePlay, Clapperboard, Code, Coffee, Cpu, CreditCard, Download, Dumbbell,
  FileText, Film, Gauge, Hammer, Headphones, Heart, House, Image, KeyRound, Languages, Layers, LayoutGrid, Leaf, LifeBuoy, ListChecks, Lock, Mail, MapPin, Maximize, Menu, MessageCircleQuestion, MessageSquare,
  Monitor, Moon, Package, Palette, Pause, PenTool, Phone, Play, Plus, Printer, RotateCcw, Ruler, Scale, Search, Settings, Shield, ShoppingBag, ShoppingCart, SkipForward, Smartphone, Smile, Sofa, Star, Sun, Tablet, Truck, User, UserRound, Users, Utensils, Video, Wrench, X, Zap,
} from 'lucide-vue-next'
import type { Component } from 'vue'

/** Icon names the builder's `icon` fields accept. */
export const icons: Record<string, Component> = {
  'arrow-down': ArrowDown, 'arrow-left': ArrowLeft, 'arrow-corner': ArrowUpLeft, award: Award, badge: BadgeCheck, book: BookOpen, building: Building2, calendar: CalendarCheck, camera: Camera, check: Check, 'chevron-down': ChevronDown,
  'play-circle': CirclePlay, clapper: Clapperboard, code: Code, coffee: Coffee, cpu: Cpu, card: CreditCard, download: Download, gym: Dumbbell, file: FileText, film: Film, gauge: Gauge, hammer: Hammer, headphones: Headphones, heart: Heart, home: House,
  image: Image, key: KeyRound, languages: Languages, layers: Layers, grid: LayoutGrid, leaf: Leaf, support: LifeBuoy, list: ListChecks, lock: Lock, mail: Mail, pin: MapPin, expand: Maximize, menu: Menu, question: MessageCircleQuestion, message: MessageSquare,
  desktop: Monitor, moon: Moon, package: Package, palette: Palette, pause: Pause, pen: PenTool, phone: Phone, play: Play, plus: Plus, printer: Printer, replay: RotateCcw, ruler: Ruler, scale: Scale, search: Search, settings: Settings, shield: Shield,
  bag: ShoppingBag, cart: ShoppingCart, next: SkipForward, mobile: Smartphone, smile: Smile, sofa: Sofa, star: Star, sun: Sun, tablet: Tablet, truck: Truck, user: User, account: UserRound, users: Users, food: Utensils, video: Video, wrench: Wrench, close: X, zap: Zap,
}
