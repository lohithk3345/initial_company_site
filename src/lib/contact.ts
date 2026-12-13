import { COMPANY_INFO } from '@/config/company';

export interface ContactPayload {
    name: string;
    email: string;
    inquiryType: string;
    message: string;
    botcheck?: string;
}

export interface ContactResult {
    ok: boolean;
    message: string;
}

export async function submitContactForm(payload: ContactPayload): Promise<ContactResult> {
    // Honeypot anti-spam check
    if (payload.botcheck) {
        return { ok: true, message: 'Message received.' };
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
        return {
            ok: false,
            message: `Form key not configured yet. Please email ${COMPANY_INFO.contacts.general} directly.`,
        };
    }

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify({
                access_key: accessKey,
                subject: `[AXONROCK Website] ${payload.inquiryType} — ${payload.name}`,
                from_name: 'AXONROCK Web Inquiry',
                name: payload.name,
                email: payload.email,
                inquiry_type: payload.inquiryType,
                message: payload.message,
            }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
            return {
                ok: true,
                message: 'Inquiry received. Our Bengaluru team will respond shortly.',
            };
        }

        return {
            ok: false,
            message: data.message || `Submission failed. Please email ${COMPANY_INFO.contacts.general}.`,
        };
    } catch {
        return {
            ok: false,
            message: `Network error. Please email ${COMPANY_INFO.contacts.general} directly.`,
        };
    }
}