import type React from 'react';
import type { NavItem } from '@/types/layouts/navbar';

export const handleSectionScroll = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
) => {
    if (!item.scroll || !item.href?.startsWith('/#')) return;

    event.preventDefault();

    const targetId = item.href.replace('/#', '');
    const element = document.getElementById(targetId);

    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    } else {
        window.location.href = item.href;
    }
};
