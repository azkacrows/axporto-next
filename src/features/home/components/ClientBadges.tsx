const ClientBadges = ({ clientName }: { clientName: string }) => {
    return (
        <div className="px-5 mx-1 py-2 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-base font-semibold disabled:pointer-events-none disabled:opacity-50 [&_span]:select-none [&_svg]:pointer-events-none cursor-pointer shrink-0 [&_svg]:shrink-0 outline-none bg-primary text-primary-foreground shadow-xs hover:bg-background hover:text-foreground border border-transparent hover:border hover:border-foreground">
            <span className="truncate max-w-20">{clientName}</span>
        </div>
    );
};

export default ClientBadges;
