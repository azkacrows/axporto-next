'use client';
import React from 'react';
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
import { handleSectionScroll } from '@/components/layouts/navbar/sectionScroll';

export function MenuBar({ navItems, languages }: { navItems: NavItem[]; languages: Language[] }) {
    return (
        <>
            <MobileNav navItems={navItems} languages={languages} />
            <div className="hidden md:flex">
                <NavigationMenu viewport={false}>
                    <NavigationMenuList>
                        {navItems.map((item, index) =>
                            item.children ? (
                                <NavigationMenuItem key={index}>
                                    <NavigationMenuTrigger className="cursor-pointer hover:underline hover:underline-offset-4 active:underline active:underline-offset-4 focus:underline focus:underline-offset-4 data-[state=open]:underline data-[state=open]:underline-offset-4 font-normal hover:bg-background focus:bg-background data-[state=open]:bg-background data-[state=open]:hover:bg-background data-[state=open]:focus:bg-background">
                                        {item.label}
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent className="bg-background! border-foreground/20 left-1/2 z-50 -translate-x-1/2">
                                        <NavigationMenuList className="grid w-xl max-w-[calc(100vw-2rem)] gap-1 grid-cols-3 lg:w-2xl">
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
                                            onClick={(e) => handleSectionScroll(e, item)}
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
            <div className="hidden md:flex items-center mx-1">
                <ToggleLanguage languages={languages} variant="dropdown" />
            </div>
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
            <NavigationMenuLink
                className="group/item flex-row items-start gap-2 hover:bg-transparent focus:bg-transparent"
                asChild
            >
                <Link href={href}>
                    <span
                        aria-hidden="true"
                        className="bg-foreground mt-0.5 h-4 w-2 shrink-0 -skew-x-12 -translate-x-0.5 opacity-0 transition duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus/item:translate-x-0 group-focus/item:opacity-100 motion-reduce:transition-none"
                    />
                    <span className="flex flex-col gap-1">
                        <span className="text-base leading-none font-medium">{title}</span>
                        <span className="text-muted-foreground group-hover/item:text-foreground group-focus/item:text-foreground text-sm leading-snug transition-colors motion-reduce:transition-none">
                            {children}
                        </span>
                    </span>
                </Link>
            </NavigationMenuLink>
        </li>
    );
}
