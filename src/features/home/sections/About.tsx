'use client';
import { useRef, useState, useEffect } from 'react';
import { PageBadges } from '@/components/shared';
import { VideoPlayer } from '@/features/home/components';
import { useTranslations } from 'next-intl';
import { videoLinks } from '@/data/videoLinks.json';

const About = () => {
    const videoContainerRef = useRef<HTMLDivElement>(null);
    const [isVideoVisible, setIsVideoVisible] = useState(false);

    const t = useTranslations('about');

    useEffect(() => {
        const videoContainer = videoContainerRef.current;
        if (!videoContainer) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVideoVisible(entry.isIntersecting);
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px 100px 0px',
            }
        );

        observer.observe(videoContainer);

        return () => {
            if (videoContainer) {
                observer.unobserve(videoContainer);
            }
        };
    }, []);

    return (
        <div
            ref={videoContainerRef}
            className="w-full h-fit flex flex-col items-center lg:mt-8 mx-auto"
        >
            <PageBadges pageName="About Sections" />
            <div className="h-full w-full flex flex-col md:grid md:grid-cols-2 md:grid-rows-2 gap-6 mx-auto">
                <div className="w-full h-full md:col-span-2 flex flex-col items-center justify-center text-muted-foreground">
                    {t.rich('tagline', {
                        h2: (chunks) => (
                            <h2 className="h-fit text-[clamp(1rem,5vw,5rem)] text-center text-pretty md:text-balance">
                                {chunks}
                            </h2>
                        ),
                        strong: (chunks) => (
                            <span className="font-bold text-foreground">{chunks}</span>
                        ),
                    })}
                </div>
                <div className="w-full h-full flex flex-col items-center justify-center">
                    <VideoPlayer listVideo={videoLinks} isVisible={isVideoVisible} />
                </div>
                <div className="w-full h-full md:max-w-sm lg:max-w-lg flex flex-col items-start justify-center gap-4 text-[clamp(1rem,2vw,2rem)] text-muted-foreground">
                    <p>{t('description')}</p>
                </div>
            </div>
        </div>
    );
};

export default About;
