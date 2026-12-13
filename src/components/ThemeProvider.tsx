'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import {
    ColorMode,
    DEFAULT_MODE,
    DEFAULT_THEME,
    THEMES,
    ThemeId,
} from '@/config/themes';

interface ThemeContextValue {
    theme: ThemeId;
    mode: ColorMode;
    setTheme: (theme: ThemeId) => void;
    toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
    theme: DEFAULT_THEME,
    mode: DEFAULT_MODE,
    setTheme: () => { },
    toggleMode: () => { },
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setThemeState] = useState<ThemeId>(DEFAULT_THEME);
    const [mode, setModeState] = useState<ColorMode>(DEFAULT_MODE);

    useEffect(() => {
        const savedTheme = localStorage.getItem('axonrock-theme') as ThemeId | null;
        const savedMode = localStorage.getItem('axonrock-mode') as ColorMode | null;

        const validTheme =
            savedTheme && THEMES.some((t) => t.id === savedTheme) ? savedTheme : DEFAULT_THEME;
        const validMode: ColorMode =
            savedMode === 'light' || savedMode === 'dark' ? savedMode : DEFAULT_MODE;

        setThemeState(validTheme);
        setModeState(validMode);
        document.documentElement.setAttribute('data-theme', validTheme);
        document.documentElement.setAttribute('data-mode', validMode);
    }, []);

    const setTheme = (nextTheme: ThemeId) => {
        setThemeState(nextTheme);
        localStorage.setItem('axonrock-theme', nextTheme);
        document.documentElement.setAttribute('data-theme', nextTheme);
    };

    const toggleMode = () => {
        const nextMode: ColorMode = mode === 'dark' ? 'light' : 'dark';
        setModeState(nextMode);
        localStorage.setItem('axonrock-mode', nextMode);
        document.documentElement.setAttribute('data-mode', nextMode);
    };

    return (
        <ThemeContext.Provider value={{ theme, mode, setTheme, toggleMode }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);