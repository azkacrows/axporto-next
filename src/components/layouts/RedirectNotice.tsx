import Link from 'next/link';

export function RedirectNotice({ to }: { to: string }) {
    return (
        <>
            <meta httpEquiv="refresh" content={`0; url=${to}`} />
            <p>
                This page has moved to <Link href={to}>{to}</Link>.
            </p>
        </>
    );
}
