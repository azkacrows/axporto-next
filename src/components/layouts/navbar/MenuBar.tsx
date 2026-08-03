'use client';
import React from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuContent,
    NavigationMenuTrigger,
    NavigationMenuLink,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import type { Language } from '@/types/intl/i18n';
import type { NavItem } from '@/types/layouts/navbar';
import ToggleLanguage from '@/components/layouts/navbar/ToggleLanguage';

export function MenuBar({ navItems, languages }: { navItems: NavItem[]; languages: Language[] }) {
    const { isMobile } = useMediaQuery();

    return (
        <>
            {isMobile ? (
                <div className="md:hidden flex items-center">
                    <Sheet>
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
                            className="w-3xs sm:w-2xs bg-popover text-popover-foreground border-l border-l-ring md:hidden"
                        >
                            <SheetHeader className="text-left">
                                <SheetTitle className="text-xl font-bold ">Navigation</SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col gap-1 px-4">
                                {navItems.map((item, index) =>
                                    item.children ? (
                                        <Accordion
                                            key={index}
                                            type="single"
                                            collapsible
                                            className="w-full"
                                        >
                                            <AccordionItem
                                                value={item.label}
                                                className="cursor-pointer"
                                            >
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
                                                key={index}
                                                className="block py-2 my-1 px-1 hover:bg-background focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none focus-visible:outline-none focus:bg-background focus-visible:bg-background rounded-sm"
                                                onClick={(e) => {
                                                    if (
                                                        item.scroll &&
                                                        item.href?.startsWith('/#')
                                                    ) {
                                                        e.preventDefault();
                                                        const targetId = item.href.replace(
                                                            '/#',
                                                            ''
                                                        );
                                                        const element =
                                                            document.getElementById(targetId);
                                                        if (element) {
                                                            element.scrollIntoView({
                                                                behavior: 'smooth',
                                                            });
                                                        } else {
                                                            // If element not found on current page, redirect to homepage with hash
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
                                <div className="mt-8">
                                    <ToggleLanguage languages={languages} variant="inline" />
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            ) : (
                <>
                    {/* center Menu */}
                    <div className="flex">
                        <NavigationMenu>
                            <NavigationMenuList>
                                {navItems.map((item, index) =>
                                    item.children ? (
                                        <NavigationMenuItem key={index}>
                                            <NavigationMenuTrigger className="cursor-pointer hover:underline hover:underline-offset-4 active:underline active:underline-offset-4 focus:underline focus:underline-offset-4 data-[state=open]:underline data-[state=open]:underline-offset-4 font-normal hover:bg-background focus:bg-background data-[state=open]:bg-background data-[state=open]:hover:bg-background data-[state=open]:focus:bg-background">
                                                {item.label}
                                            </NavigationMenuTrigger>
                                            <NavigationMenuContent>
                                                <NavigationMenuList className="grid w-lg gap-1 grid-cols-2">
                                                    {item.children.map((child, childIndex) => (
                                                        <ListItem
                                                            key={childIndex}
                                                            title={child.label}
                                                            href={child.href || ''}
                                                        >
                                                            {child.describe}
                                                        </ListItem>
                                                    ))}
                                                </NavigationMenuList>
                                            </NavigationMenuContent>
                                        </NavigationMenuItem>
                                    ) : (
                                        <NavigationMenuItem key={index}>
                                            <NavigationMenuLink
                                                className={`${navigationMenuTriggerStyle()} hover:underline hover:underline-offset-4 font-normal hover:bg-background focus:bg-background data-[state=open]:bg-background data-[state=open]:hover:bg-background data-[state=open]:focus:bg-background`}
                                                asChild
                                            >
                                                <Link
                                                    href={item.href || '/'}
                                                    onClick={(e) => {
                                                        if (
                                                            item.scroll &&
                                                            item.href?.startsWith('/#')
                                                        ) {
                                                            e.preventDefault();
                                                            const targetId = item.href.replace(
                                                                '/#',
                                                                ''
                                                            );
                                                            const element =
                                                                document.getElementById(targetId);
                                                            if (element) {
                                                                element.scrollIntoView({
                                                                    behavior: 'smooth',
                                                                });
                                                            } else {
                                                                // If element not found on current page, redirect to homepage with hash
                                                                window.location.href = item.href;
                                                            }
                                                        }
                                                    }}
                                                >
                                                    {item.label}
                                                </Link>
                                            </NavigationMenuLink>
                                        </NavigationMenuItem>
                                    )
                                )}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>
                    {/* Right Section */}
                    <div className="flex items-center mx-1">
                        {/* Language Selector */}
                        <ToggleLanguage languages={languages} variant="dropdown" />
                    </div>
                </>
            )}
        </>
    );
}

function ListItem({
    title,
    children,
    href,
    ...props
}: React.ComponentPropsWithoutRef<'li'> & { href: string }) {
    return (
        <li {...props}>
            <NavigationMenuLink className="hover:bg-background focus:bg-background" asChild>
                <Link href={href}>
                    <div className="text-sm leading-none font-medium">{title}</div>
                    <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
                        {children}
                    </p>
                </Link>
            </NavigationMenuLink>
        </li>
    );
}
