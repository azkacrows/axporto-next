'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Link, usePathname } from '@/i18n/routing';
import type { Language } from '@/types/intl/i18n';
import type { NavItem } from '@/types/layouts/navbar';
import ToggleLanguage from '@/components/layouts/navbar/ToggleLanguage';

const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';

const revealClassName =
    'animate-in fade-in-0 slide-in-from-bottom-2 duration-300 fill-mode-backwards motion-reduce:animate-none';

const revealDelay = (index: number) =>
    ({ '--tw-animation-delay': `${index * 40}ms` }) as React.CSSProperties;

export function MobileNav({ navItems, languages }: { navItems: NavItem[]; languages: Language[] }) {
    const t = useTranslations('navBar');
    const pathname = usePathname();
    const [open, setOpen] = React.useState(false);

    const closeDrawer = () => setOpen(false);

    const isActive = (href?: string) =>
        Boolean(href) && normalizePath(pathname) === normalizePath(href as string);

    const activeSection = navItems.find((item) =>
        item.children?.some((child) => isActive(child.href))
    )?.label;

    return (
        <div className="md:hidden flex items-center">
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                    <Button
                        className="w-12 text-foreground hover:bg-transparent bg-inherit focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        aria-label="Open Navigation Menu"
                    >
                        <Menu className="size-6" />
                    </Button>
                </SheetTrigger>
                <SheetContent
                    side="right"
                    className="w-2xs sm:w-xs bg-background text-foreground border-l border-foreground/25 shadow-[inset_1px_0_0_oklch(1_0_0/0.08)] md:hidden"
                >
                    <SheetHeader className="text-left pr-12">
                        <SheetTitle className="text-xs font-normal uppercase tracking-[0.2em] text-foreground/40">
                            {t('menuTitle')}
                        </SheetTitle>
                        <SheetDescription className="sr-only">
                            {t('menuDescription')}
                        </SheetDescription>
                    </SheetHeader>
                    <div className="flex flex-1 flex-col overflow-y-auto px-4">
                        {navItems.map((item, index) =>
                            item.children ? (
                                <Accordion
                                    key={index}
                                    type="single"
                                    collapsible
                                    defaultValue={activeSection}
                                    className={`w-full ${revealClassName}`}
                                    style={revealDelay(index)}
                                >
                                    <AccordionItem value={item.label} className="border-b-0">
                                        <AccordionTrigger className="min-h-11 items-center gap-2 py-2 text-3xl font-light tracking-tight text-foreground/40 transition-colors cursor-pointer hover:no-underline hover:text-foreground data-[state=open]:text-foreground [&>svg]:size-5 [&>svg]:translate-y-0 [&>svg]:text-foreground/30">
                                            {item.label}
                                        </AccordionTrigger>
                                        <AccordionContent className="pb-2">
                                            <ul className="flex flex-col">
                                                {item.children.map((child, childIndex) => (
                                                    <li key={childIndex}>
                                                        <Link
                                                            href={child.href || ''}
                                                            onClick={closeDrawer}
                                                            aria-current={
                                                                isActive(child.href)
                                                                    ? 'page'
                                                                    : undefined
                                                            }
                                                            className={`flex min-h-11 items-center border-l pl-4 text-base font-light transition-colors focus:outline-none focus-visible:underline focus-visible:underline-offset-4 ${
                                                                isActive(child.href)
                                                                    ? 'border-foreground text-foreground'
                                                                    : 'border-foreground/15 text-foreground/40 hover:text-foreground'
                                                            }`}
                                                        >
                                                            {child.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </AccordionContent>
                                    </AccordionItem>
                                </Accordion>
                            ) : (
                                <Link
                                    key={index}
                                    href={item.href || ''}
                                    aria-current={isActive(item.href) ? 'page' : undefined}
                                    style={revealDelay(index)}
                                    className={`flex min-h-11 items-center py-2 text-3xl font-light tracking-tight transition-colors focus:outline-none focus-visible:underline focus-visible:underline-offset-4 ${revealClassName} ${
                                        isActive(item.href)
                                            ? 'text-foreground'
                                            : 'text-foreground/40 hover:text-foreground'
                                    }`}
                                    onClick={(e) => {
                                        closeDrawer();
                                        if (item.scroll && item.href?.startsWith('/#')) {
                                            e.preventDefault();
                                            const targetId = item.href.replace('/#', '');
                                            const element = document.getElementById(targetId);
                                            if (element) {
                                                element.scrollIntoView({
                                                    behavior: 'smooth',
                                                });
                                            } else {
                                                window.location.href = item.href;
                                            }
                                        }
                                    }}
                                >
                                    {item.label}
                                </Link>
                            )
                        )}
                    </div>
                    <div
                        className={`border-t border-foreground/15 px-4 pb-2 ${revealClassName}`}
                        style={revealDelay(navItems.length)}
                    >
                        <ToggleLanguage
                            languages={languages}
                            variant="inline"
                            onSelect={closeDrawer}
                        />
                    </div>
                </SheetContent>
            </Sheet>
        </div>
    );
}
