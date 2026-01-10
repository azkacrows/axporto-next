'use client';
import { useTranslations } from 'next-intl';
import type { Language } from '@/types/intl/i18n';
import type { NavItem } from '@/types/layouts/navbar';

import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui';
import { MenuBar } from '@/components/layouts/navbar/';

const NavBar = () => {
    const t = useTranslations('navBar');

    const menuItems: NavItem[] = [
        {
            label: t('works.label'),
            children: [
                {
                    label: t('works.children.0.label'),
                    describe: t('works.children.0.describe'),
                    href: '/experiences',
                },
                {
                    label: t('works.children.1.label'),
                    describe: t('works.children.1.describe'),
                    href: '/projects',
                },
                {
                    label: t('works.children.2.label'),
                    describe: t('works.children.2.describe'),
                    href: '/certificates',
                },
            ],
        },
        { label: t('blog.label'), href: '' },
        { label: t('contact.label'), href: '/#contact', scroll: true },
    ];

    const languages: Language[] = [
        { code: 'id', name: 'ID', desc: 'Bahasa Indonesia' },
        { code: 'en', name: 'EN', desc: 'English Languages' },
        { code: 'ja', name: 'JA', desc: '日本言語' },
    ];

    return (
        <header className="flex items-center justify-center sticky top-0 z-50 w-full bg-background min-h-12">
            <nav className="flex items-center justify-between h-12 w-full">
                {/* Logo */}
                <div className="flex items-center justify-between max-w-28 w-full">
                    <Button
                        variant={'link'}
                        className="p-1 text-2xl md:text-xl text-foreground font-bold focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        asChild
                    >
                        <Link href={`/`}>Jamal</Link>
                    </Button>
                </div>
                {/* Navigation menu */}
                <MenuBar navItems={menuItems} languages={languages} />
            </nav>
        </header>
    );
};

export default NavBar;
