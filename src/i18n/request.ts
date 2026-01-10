import { getRequestConfig } from 'next-intl/server';
import type { AbstractIntlMessages } from 'next-intl';
import fs from 'fs';
import path from 'path';
import { routing } from './routing';

import type { Locale } from '@/types';

const messagesCache: Record<string, AbstractIntlMessages> = {};

const findLocaleJsonFiles = (dir: string, locale: string, acc: string[] = []): string[] => {
    if (!fs.existsSync(dir)) return acc;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            findLocaleJsonFiles(full, locale, acc);
        } else if (entry.isFile() && entry.name === `${locale}.json`) {
            acc.push(full);
        }
    }
    return acc;
};

export default getRequestConfig(async ({ requestLocale }) => {
    let locale = await requestLocale;

    if (!locale || !routing.locales.includes(locale as Locale)) {
        locale = routing.defaultLocale;
    }

    const messagesRoot = path.join(process.cwd(), 'src', 'messages');
    let messages: AbstractIntlMessages = messagesCache[locale] ?? {};
    if (Object.keys(messages).length === 0) {
        const files = findLocaleJsonFiles(messagesRoot, locale).sort();
        for (const filePath of files) {
            try {
                const raw = fs.readFileSync(filePath, 'utf8');
                const data = JSON.parse(raw) as AbstractIntlMessages;
                messages = { ...messages, ...data };
            } catch (err) {
                console.error('Failed to read messages file', { filePath, err });
            }
        }

        if (Object.keys(messages).length === 0 && locale !== routing.defaultLocale) {
            const fallbackFiles = findLocaleJsonFiles(messagesRoot, routing.defaultLocale).sort();
            for (const filePath of fallbackFiles) {
                try {
                    const raw = fs.readFileSync(filePath, 'utf8');
                    const data = JSON.parse(raw) as AbstractIntlMessages;
                    messages = { ...messages, ...data };
                } catch (err) {
                    console.error('Failed to read fallback messages file', { filePath, err });
                }
            }
        }

        messagesCache[locale] = messages;
    }

    return {
        locale,
        messages,
        timeZone: 'UTC',
        now: new Date(),
    };
});
