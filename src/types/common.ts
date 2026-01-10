import type { ReactNode } from 'react';

export interface PageProps {
    params: Promise<{ locale: string }>;
}

export interface LayoutProps {
    children: ReactNode;
    params: Promise<{ locale: string }>;
}

export interface LocaleSwitcherProps {
    children: ReactNode;
    defaultValue: string;
    label: string;
}
