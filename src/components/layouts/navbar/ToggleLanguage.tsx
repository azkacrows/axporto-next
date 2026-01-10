'use client';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import { useLocale as useLocaleHook } from '@/hooks/useLocale';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { Language } from '@/types/intl/i18n';

type ToggleLanguageProps = { languages: Language[] };

const ToggleLanguage = ({ languages }: ToggleLanguageProps) => {
    const { isMobile } = useMediaQuery();
    const { locale, switchLocale } = useLocaleHook();

    const currentLabel = languages.find((l) => l.code === locale)?.name ?? locale.toUpperCase();
    const mobileCurrentLabel = languages.find((l) => l.code === locale)?.desc ?? locale;

    return (
        <>
            {isMobile ? (
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem
                        value="language"
                        className="px-2 rounded-sm last:border-b-2 border-2"
                    >
                        <AccordionTrigger className="text-base items-center py-2 group hover:no-underline last:[&>svg]:hidden focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-ring/35 cursor-pointer">
                            {mobileCurrentLabel}
                            <span className="border-l-2 border-foreground/20 px-1 flex items-center">
                                <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
                            </span>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="flex flex-col gap-2 pt-2 cursor-pointer">
                                {languages.map((lang) => (
                                    <button
                                        key={lang.code}
                                        onClick={() => switchLocale(lang.code)}
                                        className="text-left px-3 py-2 rounded-md hover:bg-background transition-colors cursor-pointer"
                                    >
                                        <div className="text-sm leading-none font-medium mb-1">
                                            {lang.name}
                                        </div>
                                        <p className="text-muted-foreground line-clamp-1 text-xs leading-snug">
                                            {lang.desc}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            ) : (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant={'outline'}
                            className="flex items-center px-0 rounded-sm group border-2 focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-ring/35 cursor-pointer"
                        >
                            <span className="w-9 px-1.5">{currentLabel}</span>
                            <span className="border-l-2 border-foreground/20 px-1 flex items-center">
                                <ChevronDown
                                    strokeWidth={3}
                                    className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180"
                                />
                            </span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {languages.map((lang) => (
                            <DropdownMenuItem
                                key={lang.code}
                                onClick={() => switchLocale(lang.code)}
                                className="cursor-pointer hover:bg-background transition-colors focus:bg-background data-[state=open]:bg-background data-[state=open]:hover:bg-background data-[state=open]:focus:bg-background"
                            >
                                <div className="w-6 text-sm leading-none font-medium">
                                    {lang.name}
                                </div>
                                <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
                                    {lang.desc}
                                </p>
                                {/* {lang.name} */}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
        </>
    );
};

export default ToggleLanguage;
