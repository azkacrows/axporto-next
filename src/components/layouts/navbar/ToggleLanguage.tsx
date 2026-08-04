'use client';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import { useLocale as useLocaleHook } from '@/hooks/useLocale';
import type { Language } from '@/types/intl/i18n';

type ToggleLanguageVariant = 'inline' | 'dropdown';

type ToggleLanguageProps = {
    languages: Language[];
    variant: ToggleLanguageVariant;
    onSelect?: () => void;
};

const ToggleLanguage = ({ languages, variant, onSelect }: ToggleLanguageProps) => {
    const { locale, switchLocale } = useLocaleHook();

    const currentLabel = languages.find((l) => l.code === locale)?.name ?? locale.toUpperCase();

    const handleSelect = (code: Language['code']) => {
        switchLocale(code);
        onSelect?.();
    };

    return (
        <>
            {variant === 'inline' ? (
                <div className="flex flex-row items-center">
                    {languages.map((lang, index) => (
                        <div key={lang.code} className="flex flex-row items-center">
                            {index > 0 && (
                                <span aria-hidden="true" className="px-1 text-foreground/20">
                                    ·
                                </span>
                            )}
                            <button
                                type="button"
                                onClick={() => handleSelect(lang.code)}
                                aria-label={lang.desc}
                                aria-current={lang.code === locale ? 'true' : undefined}
                                className={`min-h-11 px-2 text-xs uppercase tracking-[0.2em] transition-opacity cursor-pointer focus:outline-none focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-4 ${
                                    lang.code === locale
                                        ? 'text-foreground'
                                        : 'text-foreground/40 hover:text-foreground'
                                }`}
                            >
                                {lang.name}
                            </button>
                        </div>
                    ))}
                </div>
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
                    <DropdownMenuContent
                        align="end"
                        className="bg-background border-foreground/20"
                    >
                        {languages.map((lang) => (
                            <DropdownMenuItem
                                key={lang.code}
                                onClick={() => handleSelect(lang.code)}
                                className="group/lang cursor-pointer hover:bg-transparent focus:bg-transparent"
                            >
                                <span
                                    aria-hidden="true"
                                    className="bg-foreground h-4 w-2 shrink-0 -skew-x-12 -translate-x-0.5 opacity-0 transition duration-200 group-hover/lang:translate-x-0 group-hover/lang:opacity-100 group-focus/lang:translate-x-0 group-focus/lang:opacity-100 motion-reduce:transition-none"
                                />
                                <div className="w-6 text-sm leading-none font-medium">
                                    {lang.name}
                                </div>
                                <p className="text-muted-foreground group-hover/lang:text-foreground group-focus/lang:text-foreground line-clamp-2 text-sm leading-snug transition-colors motion-reduce:transition-none">
                                    {lang.desc}
                                </p>
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
        </>
    );
};

export default ToggleLanguage;
