'use client';
import { Photo } from '@/features/home/components';
import { useTranslations } from 'next-intl';

const Home = () => {
    const t = useTranslations('home');
    return (
        <div className="grid grid-cols-1 grid-rows-6 lg:grid-cols-6 lg:grid-rows-5 gap-2 lg:gap-4 h-[calc(100vh-52px)] mx-auto sm:max-lg:mt-2">
            <div className="col-span-1 row-span-2 lg:col-span-4 lg:row-span-4 order-2 lg:order-1 flex flex-col lg:flex-row items-center lg:items-end lg:min-h-0">
                <h1 className="font-normal lg:font-light text-4xl sm:text-5xl md:text-7xl lg:text-[8rem] xl:text-[10rem] 2xl:text-[12rem] tracking-tighter leading-tight lg:leading-[0.9]">
                    {t('title')}
                </h1>
                <p className="mx-8 sm:mx-4 md:mx-2 lg:hidden font-light text-lg text-center tracking-normal leading-5 text-foreground/70 mt-4">
                    {t('subtitle')}
                </p>
            </div>
            <div className="col-span-1 row-span-3 lg:col-span-2 lg:row-span-3 lg:col-start-5 order-1 lg:order-2 flex flex-row items-center lg:items-end justify-center lg:justify-end lg:min-h-0">
                <Photo source="/assets/Profile.png" />
            </div>
            <div className="hidden lg:flex flex-row items-end justify-end col-span-1 row-span-1 lg:col-start-6 lg:row-start-4 order-3">
                <p className="font-light text-lg text-end tracking-normal leading-5 text-foreground/70">
                    {t('subtitle')}
                </p>
            </div>
        </div>
    );
};
export default Home;
