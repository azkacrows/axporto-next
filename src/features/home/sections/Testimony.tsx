'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PageBadges from '@/components/shared/PageBadges';
import Image from 'next/image';
import imageLoader from '@/lib/';
import { Skeleton } from '@/components/ui/skeleton';
import { useLocale } from '@/hooks/useLocale';
import type { Locale } from '@/types';
import enTestimonials from '@/messages/page/main/sections/testimony/en.json';
import idTestimonials from '@/messages/page/main/sections/testimony/id.json';
import jaTestimonials from '@/messages/page/main/sections/testimony/ja.json';

type Testimonial = {
    id: number;
    text: string;
    name: string;
    role: string;
    company: string;
    avatar: string | null;
};

const TESTIMONIALS_BY_LOCALE: Record<Locale, Testimonial[]> = {
    en: enTestimonials as Testimonial[],
    id: idTestimonials as Testimonial[],
    ja: jaTestimonials as Testimonial[],
};

const ROLE_COMPANY_CONNECTOR: Record<Locale, string> = {
    en: 'at',
    id: 'di',
    ja: 'で',
};

export default function Testimony() {
    const { locale } = useLocale();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const testimonials = TESTIMONIALS_BY_LOCALE[locale] ?? TESTIMONIALS_BY_LOCALE.en;
    const totalTestimonials = testimonials.length;
    const connector = ROLE_COMPANY_CONNECTOR[locale] ?? ROLE_COMPANY_CONNECTOR.en;
    const current = testimonials[currentIndex];

    const handlePrevious = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex((prev) => (prev === 0 ? totalTestimonials - 1 : prev - 1));
        setTimeout(() => setIsTransitioning(false), 500);
    };

    const handleNext = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex((prev) => (prev === totalTestimonials - 1 ? 0 : prev + 1));
        setTimeout(() => setIsTransitioning(false), 500);
    };

    return (
        <div className="w-full flex flex-col items-center justify-start h-full min-h-[calc(100vh-10rem)] mt-8 mx-auto">
            <div className="w-full relative">
                {/* Testimonials Pill Label */}
                <PageBadges pageName="Testimony Sections" />

                {/* Main Content Container */}
                <div className="flex items-center justify-center mt-16 md:mt-2">
                    {/* Left Navigation Button */}
                    <button
                        onClick={handlePrevious}
                        disabled={isTransitioning}
                        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 bg-card/75 rounded-xl items-center justify-center text-card-foreground/55 hover:bg-card hover:text-foreground hover:cursor-pointer transition-all duration-300 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2 focus:ring-offset-background"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    {/* Central Content */}
                    <div className="max-w-7xl mx-auto text-center px-4 md:px-20">
                        {/* Avatar Placeholder */}
                        <div className="relative w-32 h-32 mx-auto mb-8 rounded-xl flex items-center justify-center">
                            {isTransitioning ? (
                                <Skeleton className="w-full h-full rounded-xl" />
                            ) : (
                                <Image
                                    src={current.avatar ?? '/assets/Placeholder.png'}
                                    alt={`${current.name} Profiles`}
                                    fill
                                    className="object-cover rounded-xl"
                                    priority
                                    loader={imageLoader}
                                />
                            )}
                        </div>

                        {/* Testimonial Text */}
                        <div className="mb-10 h-73 sm:h-48.75 overflow-hidden">
                            {isTransitioning ? (
                                <div className="flex flex-col items-center gap-2 w-full">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-[90%]" />
                                    <Skeleton className="h-4 w-[80%]" />
                                    <Skeleton className="h-4 w-[70%]" />
                                    <Skeleton className="h-4 w-[60%]" />
                                </div>
                            ) : (
                                <p className="text-foreground text-xl md:text-2xl leading-relaxed tracking-wide font-light text-wrap line-clamp-9 sm:line-clamp-6 md:line-clamp-5 lg:line-clamp-5">
                                    {current.text}
                                </p>
                            )}
                        </div>

                        {/* Signature Emblem */}
                        <div className="flex items-center justify-center gap-2 mb-6">
                            <div className="w-6 h-10 bg-foreground transform -skew-x-12"></div>
                            <div className="w-6 h-10 bg-foreground transform -skew-x-12"></div>
                        </div>

                        {/* Name and Role */}
                        <div className="transition-opacity duration-500 h-14 md:h-15">
                            {isTransitioning ? (
                                <div className="flex flex-col items-center gap-2">
                                    <Skeleton className="h-4 md:h-7 w-32 mb-1" />
                                    <Skeleton className="h-3 md:h-4 w-40" />
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-foreground text-lg md:text-xl font-medium mb-2">
                                        {current.name}
                                    </h3>
                                    <p className="text-ring text-sm md:text-base">
                                        {current.role} <span>{connector}</span> {current.company}
                                    </p>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Right Navigation Button */}
                    <button
                        onClick={handleNext}
                        disabled={isTransitioning}
                        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 w-14 h-14 bg-card/75 rounded-xl items-center justify-center text-card-foreground/55 hover:bg-card hover:text-foreground hover:cursor-pointer transition-all duration-300 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2 focus:ring-offset-background"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center gap-2 mt-12 md:mt-8 px-4 md:px-0">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                if (!isTransitioning && index !== currentIndex) {
                                    setIsTransitioning(true);
                                    setCurrentIndex(index);
                                    setTimeout(() => setIsTransitioning(false), 500);
                                }
                            }}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                index === currentIndex
                                    ? 'bg-foreground w-8'
                                    : 'bg-border hover:bg-ring/50'
                            }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Mobile Navigation */}
                <div className="flex md:hidden justify-center gap-4 mt-8 px-4 md:px-0">
                    <button
                        onClick={handlePrevious}
                        disabled={isTransitioning}
                        className="w-12 h-12 bg-card/75 rounded-xl flex items-center justify-center text-card-foreground/55 hover:bg-card hover:text-foreground hover:cursor-pointer transition-all duration-300 disabled:opacity-50"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={isTransitioning}
                        className="w-12 h-12 bg-card/75 rounded-xl flex items-center justify-center text-card-foreground/55 hover:bg-card hover:text-foreground hover:cursor-pointer transition-all duration-300 disabled:opacity-50"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
