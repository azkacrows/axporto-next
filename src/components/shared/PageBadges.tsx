interface PageBadgesProps {
    pageName: string;
}

export default function PageBadges({ pageName }: PageBadgesProps) {
    if (pageName.length === 0 || pageName.length >= 24) return null;
    return (
        <div className="w-full inline-flex items-start py-4">
            <div className="w-fit max-w-52 h-7  p-px rounded-full bg-linear-300 from-foreground to-background">
                <div className="flex items-center justify-center w-full h-full px-4 text-xs text-card-foreground font-bold rounded-full bg-background">
                    {pageName}
                </div>
            </div>
        </div>
    );
}
