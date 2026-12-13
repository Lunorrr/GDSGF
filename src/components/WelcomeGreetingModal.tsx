import React, { useEffect } from 'react';
import {
  ArrowRight,
  Bot,
  Clapperboard,
  Command,
  Disc3,
  Gamepad2,
  MessageSquare,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import {
  THEME_PRESETS,
  getPresetThemeSettings,
  type ThemePresetId,
  type ThemeSettings,
} from '../utils/themes';

export const WELCOME_STORAGE_KEY = 'lux_welcomed_v1';

interface WelcomeGreetingModalProps {
  open: boolean;
  theme: ThemeSettings;
  gamesCount: number;
  onSelectTheme: (next: ThemeSettings) => void;
  onEnterPortal: (startTab?: 'games' | 'movies' | 'music' | 'ai' | 'chat') => void;
  onDismiss: () => void;
}

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function WelcomeGreetingModal({
  open,
  theme,
  gamesCount,
  onSelectTheme,
  onEnterPortal,
  onDismiss,
}: WelcomeGreetingModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        onDismiss();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onDismiss]);

  if (!open) return null;

  const greeting = getTimeGreeting();

  const highlights = [
    {
      id: 'games' as const,
      icon: Gamepad2,
      title: `${gamesCount.toLocaleString()}+ Games`,
      detail: 'HTML5 arcade & retro ports',
    },
    {
      id: 'movies' as const,
      icon: Clapperboard,
      title: 'Cinema & TV',
      detail: '500K+ films, TV & subtitles',
    },
    {
      id: 'music' as const,
      icon: Disc3,
      title: 'Music Studio',
      detail: '3D album dome & live charts',
    },
    {
      id: 'chat' as const,
      icon: MessageSquare,
      title: 'Chat & 1-on-1 DMs',
      detail: 'Live chat, Google login & DMs',
    },
  ];

  const shortThemeLabels: Record<Exclude<ThemePresetId, 'custom'>, string> = {
    'arctic-frost': 'Violet',
    'obsidian-void': 'Platinum',
    'crimson-noir': 'Crimson',
    'neon-violet': 'Amethyst',
    'frost-monochrome': 'Indigo',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-greeting-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md lux-enter"
    >
      <div className="lux-card w-full max-w-[560px] rounded-2xl p-6 sm:p-7 flex flex-col gap-5 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full blur-3xl opacity-35"
          style={{
            background:
              'radial-gradient(circle, var(--lux-accent) 0%, transparent 72%)',
          }}
        />

        {/* Header */}
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tabular uppercase tracking-[0.14em] lux-accent-text font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{greeting} · First Visit</span>
            </span>
            <h2
              id="welcome-greeting-title"
              className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#F8FAFF] leading-tight"
            >
              Welcome to{' '}
              <span className="font-cursive font-normal text-[1.15em] text-transparent bg-clip-text bg-gradient-to-r from-white via-[#f3e8ff] to-[var(--lux-accent)] pr-1">
                Lux Unblocker
              </span>
            </h2>
            <p className="text-xs sm:text-[13px] text-[#B5B2CC] leading-relaxed max-w-md">
              Your private obsidian web gateway, 3D cinema &amp; music dome, arcade library, and encrypted chat — ready out of the box.
            </p>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close welcome greeting"
            className="lux-btn-ghost w-8 h-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Destination Cards */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onEnterPortal(item.id)}
                className="lux-surface-interactive rounded-xl p-3 text-left flex items-center gap-3 cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/[0.1] flex items-center justify-center shrink-0 text-[var(--lux-accent)]">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F8FAFF] group-hover:text-white truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[#9E99B8] truncate mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Instant Theme Picker */}
        <div className="relative z-10 flex flex-col gap-2 pt-3 border-t border-white/[0.08]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11.5px] font-medium text-[#D6D2EC]">
              Pick your atmosphere
            </span>
            <span className="text-[11px] font-mono-tabular text-[#9E99B8]">
              Change anytime in Settings
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
            {THEME_PRESETS.map((preset) => {
              const active = theme.presetId === (preset.id as ThemePresetId);
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectTheme(getPresetThemeSettings(preset.id))}
                  className={`rounded-lg px-2.5 py-2 text-left transition-all cursor-pointer border flex items-center gap-2 ${
                    active
                      ? 'bg-white/[0.12] border-white/35 text-white'
                      : 'bg-white/[0.03] border-white/[0.08] text-[#B5B2CC] hover:bg-white/[0.07] hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: preset.accentColor }}
                    className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/30"
                  />
                  <span className="text-[11px] font-medium truncate">
                    {shortThemeLabels[preset.id] ?? preset.name.split(' ').pop()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stealth & Shortcuts Strip + Primary CTA */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#A8A3C2] font-mono-tabular">
            <span className="inline-flex items-center gap-1">
              <Shield className="w-3 h-3 lux-accent-text" />
              <span>Shift+Esc Panic</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Command className="w-3 h-3 lux-accent-text" />
              <span>Ctrl+K Quick Nav</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <button
              type="button"
              onClick={() => onEnterPortal('ai')}
              className="hidden sm:inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <Bot className="w-3 h-3 lux-accent-text" />
              <span>Lux AI Ready</span>
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onDismiss}
              className="lux-btn-ghost rounded-xl px-3.5 py-2 text-xs font-medium cursor-pointer"
            >
              Skip
            </button>
            <button
              type="button"
              onClick={() => onEnterPortal()}
              className="lux-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              <span>Enter Lux Unblocker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
