import {
  ArrowLeft, Baby, BadgeCheck, Banknote, BookOpen, Briefcase, Building2, CalendarCheck, CalendarClock, Check, ChevronDown, ChevronLeft, ChevronRight,
  Circle, CircleAlert, CircleUserRound, Clock, CreditCard, Download, FileCheck, FileText, Globe, GraduationCap, Handshake, Headset, Home, Hourglass,
  Languages, Luggage, Mail, MapPin, Menu, MessageCircle, Newspaper, Pause, Pencil, Phone, Plane, Play, Plus, Route, Search, SlidersHorizontal, Stamp, Target,
  TrendingUp, Trophy, User, UserCheck, Users, Video, Wallet, X, Zap, ShieldCheck,
} from 'lucide-vue-next'
import type { Component } from 'vue'

/** Icon names the builder's `icon` fields accept. */
export const icons: Record<string, Component> = {
  'arrow-left': ArrowLeft, baby: Baby, badge: BadgeCheck, banknote: Banknote, book: BookOpen, briefcase: Briefcase, building: Building2,
  'calendar-check': CalendarCheck, calendar: CalendarClock, check: Check, 'chevron-down': ChevronDown, 'chevron-left': ChevronLeft, 'chevron-right': ChevronRight,
  circle: Circle, alert: CircleAlert, 'user-circle': CircleUserRound, clock: Clock, card: CreditCard, download: Download, 'file-check': FileCheck, file: FileText, globe: Globe,
  study: GraduationCap, handshake: Handshake, headset: Headset, home: Home, hourglass: Hourglass, languages: Languages, luggage: Luggage, mail: Mail, pin: MapPin,
  menu: Menu, message: MessageCircle, news: Newspaper, pause: Pause, pencil: Pencil, phone: Phone, plane: Plane, play: Play, plus: Plus, route: Route, search: Search,
  filter: SlidersHorizontal, stamp: Stamp, target: Target, invest: TrendingUp, trophy: Trophy, user: User, 'user-check': UserCheck, users: Users, video: Video,
  wallet: Wallet, close: X, zap: Zap, shield: ShieldCheck,
}
