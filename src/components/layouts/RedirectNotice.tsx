import { MessageScreen } from '@/components/layouts/MessageScreen';

export function RedirectNotice({ to }: { to: string }) {
    return (
        <>
            <meta httpEquiv="refresh" content={`0; url=${to}`} />
            <MessageScreen
                title="Page Moved"
                description="This page has a new, shorter address. Taking you there now."
                actionLabel="Continue"
                actionHref={to}
            />
        </>
    );
}
