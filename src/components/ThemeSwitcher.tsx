'use client';

import { THEMES } from '@/config/themes';
import { useTheme } from './ThemeProvider';

export default function ThemeSwitcher() {
    const { theme, mode, setTheme, toggleMode } = useTheme();

    return (
        <div className="flex flex-wrap items-center gap-2">
            {/* Palette Selector */}
            <div
                role="group"
                aria-label="Color palette"
                className="flex items-center gap-1 rounded-lg border border-line bg-surface-subtle p-1"
            >
                {THEMES.map((item) => {
                    const active = theme === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setTheme(item.id)}
                            title={`${item.name} (${item.badge})`}
                            className={`flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] transition ${active
                                    ? 'bg-surface-elevated text-ink shadow-xs ring-1 ring-line'
                                    : 'text-ink-muted hover:text-ink'
                                }`}
                        >
                            <span
                                className="h-2.5 w-2.5 rounded-full border border-white/20"
                                style={{ backgroundColor: item.swatchPrimary }}
                            />
                            <span className="hidden sm:inline">{item.name.split(' ')[0]}</span>
                        </button>
                    );
                })}
            </div>

            {/* Dark / Light Toggle */}
            <button
                type="button"
                onClick={toggleMode}
                aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
                className="flex items-center gap-1.5 rounded-lg border border-line bg-surface-subtle px-2.5 py-1.5 font-mono text-xs text-ink hover:border-accent transition"
            >
                {mode === 'dark' ? (
                    <>
                        <svg className="h-3.5 w-3.5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                        </svg>
                        <span className="hidden md:inline">Light</span>
                    </>
                ) : (
                    <>
                        <svg className="h-3.5 w-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                        </svg>
                        <span className="hidden md:inline">Dark</span>
                    </>
                )}
            </button>
        </div>
    );
}