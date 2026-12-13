import Image from 'next/image';
import { COMPANY_INFO } from '@/config/company';

export default function Hero() {
    return (
        <section className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-[1440px] items-center px-6 py-16 lg:px-12">
            <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-7">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-accent-soft px-3.5 py-1.5 font-mono text-xs text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {COMPANY_INFO.location}
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl xl:text-6xl leading-[1.1]">
                        {COMPANY_INFO.tagline}
                    </h1>

                    <p className="mt-6 max-w-2xl text-base sm:text-lg xl:text-xl text-ink-muted leading-relaxed">
                        {COMPANY_INFO.description}
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a
                            href="#contact"
                            className="rounded-lg bg-accent px-6 py-3.5 font-mono text-sm font-medium text-accent-ink hover:bg-accent-hover transition"
                        >
                            Contact Sales & Partnerships
                        </a>
                        <a
                            href="#about"
                            className="rounded-lg border border-line bg-surface-elevated px-6 py-3.5 font-mono text-sm text-ink hover:border-accent transition"
                        >
                            Engineering Focus
                        </a>
                    </div>
                </div>

                {/* Seamless Logo Showcase Card */}
                <div className="lg:col-span-5">
                    <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-line bg-[#0d0d0d] p-8 shadow-2xl">
                        <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                            <Image
                                src={COMPANY_INFO.logoPath}
                                alt="AXONROCK Hardware & Silicon Emblem"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                        <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-3.5 font-mono text-xs text-zinc-400">
                            <span>EST. BENGALURU</span>
                            <span className="text-rose-400">SYSTEMS // SILICON</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}