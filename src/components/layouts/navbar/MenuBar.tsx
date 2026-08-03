'use client';
import React from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuContent,
    NavigationMenuTrigger,
    NavigationMenuLink,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { Link } from '@/i18n/routing';
import type { Language } from '@/types/intl/i18n';
import type { NavItem } from '@/types/layouts/navbar';
import ToggleLanguage from '@/components/layouts/navbar/ToggleLanguage';
import { MobileNav } from '@/components/layouts/navbar/MobileNav';

export function MenuBar({ navItems, languages }: { navItems: NavItem[]; languages: Language[] }) {
    const { isMobile } = useMediaQuery();

    return (
        <>
            {isMobile ? (
                <MobileNav navItems={navItems} languages={languages} />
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
