export interface NavItem {
    label: string;
    href?: string;
    describe?: string;
    children?: NavItem[];
    scroll?: boolean;
}
