export type ThemeId = 'obsidian-crimson' | 'silicon-titanium' | 'pcb-copper' | 'foundry-cobalt';
export type ColorMode = 'dark' | 'light';

export interface ThemeDefinition {
    id: ThemeId;
    name: string;
    badge: string;
    swatchPrimary: string;
    swatchSecondary: string;
}

export const DEFAULT_THEME: ThemeId = 'obsidian-crimson';
export const DEFAULT_MODE: ColorMode = 'dark';

export const THEMES: ThemeDefinition[] = [
    {
        id: 'obsidian-crimson',
        name: 'Obsidian Crimson',
        badge: 'Flagship',
        swatchPrimary: '#e11d48',
        swatchSecondary: '#18181b',
    },
    {
        id: 'silicon-titanium',
        name: 'Silicon Titanium',
        badge: 'Clean',
        swatchPrimary: '#be123c',
        swatchSecondary: '#94a3b8',
    },
    {
        id: 'pcb-copper',
        name: 'PCB & Copper',
        badge: 'Hardware',
        swatchPrimary: '#d97706',
        swatchSecondary: '#0f172a',
    },
    {
        id: 'foundry-cobalt',
        name: 'Foundry Cobalt',
        badge: 'Deep Tech',
        swatchPrimary: '#2563eb',
        swatchSecondary: '#e11d48',
    },
];