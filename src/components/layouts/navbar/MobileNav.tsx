'use client';
import React from 'react';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import type { Language } from '@/types/intl/i18n';
import type { NavItem } from '@/types/layouts/navbar';
import ToggleLanguage from '@/components/layouts/navbar/ToggleLanguage';

export function MobileNav({ navItems, languages }: { navItems: NavItem[]; languages: Language[] }) {
    const [open, setOpen] = React.useState(false);

    const closeDrawer = () => setOpen(false);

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
                    className="w-2xs sm:w-xs bg-popover text-popover-foreground border-l border-l-ring md:hidden"
                >
                    <SheetHeader className="text-left pr-12">
                        <SheetTitle className="text-xl font-bold ">Navigation</SheetTitle>
                    </SheetHeader>
                    <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-4">
                        {navItems.map((item, index) =>
                            item.children ? (
                                <Accordion key={index} type="single" collapsible className="w-full">
                                    <AccordionItem value={item.label} className="cursor-pointer">
                                        <AccordionTrigger className="px-1 py-2 my-1 underline-offset-2 text-base cursor-pointer">
                                            {item.label}
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <ul className=" space-y-2 text-sm">
                                                {item.children.map((child, childIndex) => (
                                                    <li
                                                        key={childIndex}
                                                        className="py-2 px-4 cursor-pointer font-normal hover:bg-background focus:bg-background rounded-sm"
                                                    >
                                                        <Link
                                                            className="focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none focus-visible:outline-none focus:bg-background focus-visible:bg-background"
                                                            href={child.href || ''}
                                                            onClick={closeDrawer}
                                                        >
                                                            <div className="text-sm leading-none font-medium mb-0.5">
                                                                {child.label}
                                                            </div>
                                                            <p className="text-muted-foreground line-clamp-1 text-xs leading-snug">
                                                                {child.describe}
                                                            </p>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </AccordionContent>
                                    </AccordionItem>
                                </Accordion>
                            ) : (
                                <React.Fragment key={index}>
                                    <Separator className="border-b" />
                                    <Link
                                        href={item.href || ''}
                                        className="block py-2 my-1 px-1 hover:bg-background focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none focus-visible:outline-none focus:bg-background focus-visible:bg-background rounded-sm"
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
                                </React.Fragment>
                            )
                        )}
                    </div>
                    <div className="border-t border-foreground/15 px-4 pb-2">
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
