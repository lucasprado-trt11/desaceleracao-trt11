import {
  Accessibility, Armchair, ArrowLeft, ArrowRight, BookOpen, Bookmark, Brain, CalendarDays, CalendarPlus, Check,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock, Cloud, Coffee, Contrast, Copy, Download, Droplet,
  ExternalLink, Eye, House, FileText, Filter, Footprints, Globe, Hand, Headphones, Heart, Hourglass, Info, Leaf, List,
  ListChecks, Lock, Locate, Mail, Map as MapIcon, MapPin, Menu, Mic, Moon, Move, Navigation, Pause, Pencil, PersonStanding,
  Play, Plus, Puzzle, RotateCcw, Save, Search, Send, Share2, ShieldCheck, SmilePlus, Sparkle, Square,
  StretchHorizontal, Sun, SunMoon, Sunrise, Sunset, Timer, Trash2, TriangleAlert, Type, User, Users, Video, Volume2,
  VolumeX, Waves, Wind, X, type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  wind: Wind, timer: Timer, brain: Brain, 'map-pin': MapPin, 'book-open': BookOpen, 'calendar-days': CalendarDays,
  armchair: Armchair, search: Search, accessibility: Accessibility, 'sun-moon': SunMoon, heart: Heart, pause: Pause,
  play: Play, 'rotate-ccw': RotateCcw, x: X, check: Check, bookmark: Bookmark, 'volume-x': VolumeX, 'volume-2': Volume2,
  eye: Eye, droplet: Droplet, footprints: Footprints, leaf: Leaf, waves: Waves, cloud: Cloud, info: Info,
  'triangle-alert': TriangleAlert, 'arrow-right': ArrowRight, 'arrow-left': ArrowLeft, menu: Menu,
  'chevron-down': ChevronDown, 'chevron-left': ChevronLeft, 'chevron-right': ChevronRight, 'trash-2': Trash2,
  lock: Lock, hourglass: Hourglass, square: Square, move: Move, headphones: Headphones, clock: Clock, user: User,
  users: Users, 'list-checks': ListChecks, sparkle: Sparkle, 'smile-plus': SmilePlus, 'shield-check': ShieldCheck,
  puzzle: Puzzle, hand: Hand, coffee: Coffee, sunset: Sunset, sunrise: Sunrise,
  'stretch-horizontal': StretchHorizontal, 'person-standing': PersonStanding, type: Type, contrast: Contrast,
  moon: Moon, sun: Sun, 'circle-help': CircleHelp, mail: Mail, 'share-2': Share2, download: Download,
  'external-link': ExternalLink, navigation: Navigation, plus: Plus, video: Video, 'file-text': FileText, mic: Mic,
  save: Save, pencil: Pencil, copy: Copy, 'calendar-plus': CalendarPlus, globe: Globe, send: Send, locate: Locate,
  filter: Filter, list: List, map: MapIcon, home: House,
};

export type IconProps = { name: string; size?: number; label?: string; strokeWidth?: number; className?: string };

export function Icon({ name, size = 20, label, strokeWidth = 1.75, className }: IconProps) {
  const Cmp = ICONS[name] ?? Info;
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true, focusable: false };
  return <Cmp className={['dz-icon', className].filter(Boolean).join(' ')} size={size} strokeWidth={strokeWidth} {...a11y} />;
}
