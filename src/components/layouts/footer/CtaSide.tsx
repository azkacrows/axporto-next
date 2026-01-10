'use client';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Send, StarIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useContactSend } from '@/hooks/useContactSend';

export const CtaSide = () => {
    const [isInvalid, setIsInvalid] = useState(false);
    const [email, setEmail] = useState('');
    const { sendMessage } = useContactSend();

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const emailPattern = /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/;
        const isValid = emailPattern.test(e.target.value);
        setIsInvalid(e.target.value.length > 0 && !isValid);
        setEmail(e.target.value);
    };

    const t = useTranslations('footer.ctaside');

    const handleSubmit = async () => {
        if (!email || isInvalid) {
            toast.error('Please enter a valid email address.');
            return;
        }

        await toast.promise(
            (async () => {
                const isSuccess = await sendMessage(email);

                await new Promise((resolve) => {
                    setTimeout(resolve, 3000);
                });

                if (!isSuccess) {
                    throw new Error('Failed to submit email.');
                }
            })(),
            {
                loading: 'Submitting email...',
                success: 'Email submitted successfully.',
                error: 'Failed to submit email. Please try again later.',
            }
        );
    };

    return (
        <div className="flex flex-col items-center justify-between h-full w-full md:py-10 gap-4">
            {/* Text Section */}
            <div className="flex flex-col self-start items-start h-full w-full max-w-xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
                    <div className="flex flex-row justify-center gap-1">
                        <span className="w-4 h-4">
                            <StarIcon className="w-full h-full fill-foreground" />
                        </span>
                        <p className="text-sm font-medium">{t('ask')}</p>
                    </div>
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-black leading-tight">
                        {t('answer')} <span className="sm:hidden">{t('piece')}</span>
                    </h3>
                </div>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-pretty leading-tight">
                    <span className="hidden sm:inline">{t('piece')}</span> {t('continuedAnswer')}
                </h3>
            </div>

            {/* Email section */}
            <div className="flex flex-row w-full h-full max-h-24 gap-4">
                <input
                    required
                    type="email"
                    name="email"
                    id="email"
                    placeholder={t('placeholdertext')}
                    pattern="^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$"
                    onChange={handleEmailChange}
                    className={`w-5/6 h-full text-4xl md:text-5xl lg:text-7xl caret-transparent focus:outline-0 focus-visible:outline-0 placeholder:text-card-foreground placeholder:text-4xl md:placeholder:text-5xl lg:placeholder:text-7xl focus-visible:placeholder:text-transparent transition-colors ${
                        isInvalid ? 'text-red-500' : ''
                    }`}
                />
                <div className="flex justify-center items-center w-1/6">
                    <Button
                        className="flex items-center justify-center size-12 md:size-16 rounded-full [&_svg:not([class*='size-'])]:size-4 md:[&_svg:not([class*='size-'])]:size-6 bg-card text-card-foreground hover:bg-card/80 active:bg-card/60"
                        onClick={handleSubmit}
                    >
                        <Send />
                    </Button>
                </div>
            </div>
        </div>
    );
};
