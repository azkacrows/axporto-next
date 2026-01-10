'use client';
import { Separator } from '@/components/ui/separator';
import { BentoMedia, CtaSide } from '@/components/layouts/footer/';
import { useTranslations } from 'next-intl';

const Footer = () => {
    const t = useTranslations('footer');
    const year = new Date().getFullYear();
    return (
        <div className="w-full" id="contact">
            <div className="flex flex-col mx-auto pt-8 pb-4 h-136">
                {/* cta container */}
                <div className="grid grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1 gap-1 h-full">
                    {/* Left Side - Call to Action */}
                    <div className="flex flex-row justify-center">
                        <CtaSide />
                    </div>
                    {/* Right Side - Bento Social Media Grid */}
                    <div className="flex flex-col justify-center p-4">
                        <BentoMedia />
                    </div>
                </div>

                {/* separator */}
                <Separator className="bg-foreground/20 mb-6" />

                {/* Bottom - Copyright Bar */}
                <div className="text-center">
                    <div className="text-center">
                        <p className="text-xs lg:text-base font-light text-foreground/70">
                            {t('copyright.copyright', { year })}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
