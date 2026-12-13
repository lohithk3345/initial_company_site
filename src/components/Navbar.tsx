import Image from 'next/image';
import { COMPANY_INFO } from '@/config/company';
import ThemeSwitcher from './ThemeSwitcher';

export default function Navbar() {
    return (
        <header className="sticky top-0 z-30 border-b border-line bg-surface/85 backdrop-blur-md">
            <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-12 py-3.5">
                <a href="#" className="flex items-center gap-3 group">
                    <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-line bg-zinc-950 p-0.5">
                        <Image
                            src="/images/axonrock-logo.png"
                            alt={`${COMPANY_INFO.name} Emblem`}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                    <span className="font-mono text-lg font-bold tracking-widest text-ink">
                        {COMPANY_INFO.name}
                    </span>
                </a>

                <div className="flex items-center gap-4">
                    <nav className="hidden lg:flex items-center gap-6 font-mono text-xs text-ink-muted">
                        <a href="#about" className="hover:text-ink transition">
                            ABOUT
                        </a>
                        <a href="#contact" className="hover:text-ink transition">
                            CONTACT
                        </a>
                    </nav>

                    <ThemeSwitcher />
                </div>
            </div>
        </header>
    );
}