'use client';

import { useState } from 'react';

export function useContactSend() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const discordUrl = 'https://discord.com/api/webhooks/';
    const discordChatId = '1442404484016898129';
    const discordBotToken = 'WUqiNb4ECdgUkbaQrnEhPOMb9dmdTR6xhgAIwMIMhkFimULYNI8FBm9zDaoTBV7eLtsW';

    const sendMessage = async (email: string): Promise<boolean> => {
        setLoading(true);
        setError(null);
        setSuccess(false);

        const payload = {
            content:
                '# New Contact Submitted !!\n**Subject**: Permintaan Hubungi Secepatnya\n\n**Sent From**: [AxPortfolio](https://axell.my.id/)',
            embeds: [
                {
                    color: 16777215,
                    title: `\`${email}\``,
                    timestamp: new Date().toISOString(),
                    footer: {
                        text: 'Submitted at',
                    },
                },
            ],
        };

        try {
            const res = await fetch(`${discordUrl}${discordChatId}/${discordBotToken}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                throw new Error(`HTTP Error: ${res.status}`);
            }

            setSuccess(true);
            return true;
        } catch (err: unknown) {
            if (err instanceof Error) setError(err.message);
            else setError('Unknown error');
            return false;
        } finally {
            setLoading(false);
        }
    };

    return {
        sendMessage,
        loading,
        error,
        success,
    };
}
