import Image from 'next/image';
import { COMPANY_INFO } from '@/config/company';

export default function Footer() {
    return (
        <footer className="border-t border-line bg-surface-subtle/40 py-8">
            <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 lg:px-12 sm:flex-row">
                <div className="flex items-center gap-2.5">
                    <div className="relative h-6 w-6 overflow-hidden rounded border border-line bg-zinc-950">
                        <Image
                            src="/images/axonrock-logo.png"
                            alt={COMPANY_INFO.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <span className="font-mono text-xs font-semibold tracking-wider text-ink">
                        {COMPANY_INFO.name}
                    </span>
                </div>

                <p className="font-mono text-xs text-ink-muted text-center sm:text-right">
                    © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}