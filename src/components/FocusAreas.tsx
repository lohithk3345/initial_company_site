import { COMPANY_INFO } from '@/config/company';

export default function FocusAreas() {
    return (
        <section id="about" className="scroll-mt-20 border-t border-line bg-surface-subtle/50 py-24">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
          // What We Build
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                    Engineering Focus
                </h2>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {COMPANY_INFO.pillars.map((pillar) => (
                        <article
                            key={pillar.title}
                            className="rounded-xl border border-line bg-surface-elevated p-6 transition hover:border-accent/60"
                        >
                            <span className="font-mono text-xs text-accent">{pillar.code}</span>
                            <h3 className="mt-3 font-mono text-base font-semibold text-ink">
                                {pillar.title}
                            </h3>
                            <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                                {pillar.summary}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}