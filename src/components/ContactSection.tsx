'use client';

import { FormEvent, useState } from 'react';
import { COMPANY_INFO } from '@/config/company';
import { submitContactForm } from '@/lib/contact';

export default function ContactSection() {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
    const [feedback, setFeedback] = useState('');

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus('submitting');
        setFeedback('');

        const form = e.currentTarget;
        const formData = new FormData(form);

        const result = await submitContactForm({
            name: String(formData.get('name') || ''),
            email: String(formData.get('email') || ''),
            inquiryType: String(formData.get('inquiryType') || 'General Inquiry'),
            message: String(formData.get('message') || ''),
            botcheck: String(formData.get('botcheck') || ''),
        });

        if (result.ok) {
            setStatus('sent');
            setFeedback(result.message);
            form.reset();
        } else {
            setStatus('error');
            setFeedback(result.message);
        }
    }

    return (
        <section id="contact" className="scroll-mt-20 border-t border-line py-24">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
                <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-accent">
            // Get in Touch
                    </p>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
                        Contact {COMPANY_INFO.name}
                    </h2>
                    <p className="mt-4 text-ink-muted leading-relaxed">
                        For distributor inquiries, OEM partnerships, enterprise hardware orders, or general questions, reach out directly or submit an inquiry.
                    </p>

                    <div className="mt-8 space-y-5 text-sm">
                        <div>
                            <span className="block font-mono text-xs text-ink-muted">REGISTERED ENTITY</span>
                            <span className="mt-0.5 block font-medium text-ink">{COMPANY_INFO.legalName}</span>
                        </div>

                        <div>
                            <span className="block font-mono text-xs text-ink-muted">HEADQUARTERS</span>
                            <span className="mt-0.5 block text-ink">{COMPANY_INFO.location}</span>
                        </div>

                        <div>
                            <span className="block font-mono text-xs text-ink-muted">DIRECT MAILBOXES</span>
                            <ul className="mt-1.5 space-y-1.5 font-mono text-accent">
                                <li>
                                    <a href={`mailto:${COMPANY_INFO.contacts.general}`} className="hover:underline">
                                        {COMPANY_INFO.contacts.general}
                                    </a>
                                </li>
                                <li>
                                    <a href={`mailto:${COMPANY_INFO.contacts.sales}`} className="hover:underline">
                                        {COMPANY_INFO.contacts.sales}
                                    </a>
                                </li>
                                <li>
                                    <a href={`mailto:${COMPANY_INFO.contacts.partnerships}`} className="hover:underline">
                                        {COMPANY_INFO.contacts.partnerships}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="rounded-xl border border-line bg-surface-elevated p-6 sm:p-8 space-y-4"
                >
                    {/* Hidden honeypot field against automated spam */}
                    <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

                    <div>
                        <label htmlFor="name" className="block font-mono text-xs text-ink-muted mb-1.5">
                            NAME / ORGANIZATION
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            placeholder="Radha / Company Name"
                            className="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-accent focus:outline-none"
                        />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="email" className="block font-mono text-xs text-ink-muted mb-1.5">
                                WORK EMAIL
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                placeholder="radha@company.com"
                                className="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-accent focus:outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="message" className="block font-mono text-xs text-ink-muted mb-1.5">
                            INQUIRY DETAILS
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={4}
                            required
                            placeholder="Share your inquiry here..."
                            className="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-accent focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full rounded-lg bg-accent px-4 py-3 font-mono text-sm font-medium text-accent-ink transition hover:bg-accent-hover disabled:opacity-50"
                    >
                        {status === 'submitting' ? 'Transmitting...' : 'Send Message'}
                    </button>

                    {feedback && (
                        <p
                            role="status"
                            className={`font-mono text-xs ${status === 'sent' ? 'text-emerald-400' : 'text-rose-400'
                                }`}
                        >
                            {feedback}
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}