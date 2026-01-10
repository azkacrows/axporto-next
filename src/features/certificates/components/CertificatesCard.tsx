import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { MoveUpRight, MoveDownRight } from 'lucide-react';
import { Card, CardContent } from '@/components/shared/Cards';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import imageLoader from '@/lib/image-loader';

const cardVariants = cva('w-full h-full p-0 flex justify-between', {
    variants: {
        variant: {
            top: 'flex-col',
            bottom: 'flex-col-reverse',
        },
    },
    defaultVariants: {
        variant: 'top',
    },
});

export interface CertificatesCardProps {
    variant?: VariantProps<typeof cardVariants>['variant'];
    imageSrc?: string;
    date?: string;
    title?: string;
    href?: string;
}

const formatDate = (dateStr: string): string => {
    const [day, month, year] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
};

const CertificatesCard = ({
    variant = 'top',
    imageSrc = '/assets/Placeholder.png',
    date = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    }),
    title = 'Some Projects',
    href = '#',
}: CertificatesCardProps) => {
    // Format the date if it's in DD-MM-YYYY format
    const formattedDate = date.includes('-') ? formatDate(date) : date;

    return (
        <Card className="w-full max-w-80 h-72 overflow-hidden bg-transparent group hover:-translate-y-1.5 transition ease-in-out duration-500">
            <CardContent className={cn(cardVariants({ variant }))}>
                {/* image */}
                <div className="w-full h-full max-h-52 rounded-2xl relative">
                    <Image
                        className="object-cover rounded-xl"
                        alt={`${title} image`}
                        src={imageSrc}
                        fill
                        priority
                        loader={imageLoader}
                        referrerPolicy="no-referrer"
                    />
                </div>
                {/* description */}
                <div className="w-full h-fit">
                    <div className="w-full h-full flex flex-row items-start justify-between">
                        <div className="w-full h-full flex flex-col">
                            <time className="font-normal text-muted-foreground text-base tracking-[1%]">
                                {formattedDate}
                            </time>
                            <h2 className="font-semibold text-foreground text-xl line-clamp-1">
                                {title}
                            </h2>
                        </div>
                        <Link className="w-13 h-13 flex items-center justify-end" href={href}>
                            {variant === 'top' ? (
                                <MoveUpRight className="w-7 h-7 text-foreground transform rotate-0 group-hover:-rotate-45 transition ease-in-out duration-500" />
                            ) : (
                                <MoveDownRight className="w-7 h-7 text-foreground transform rotate-0 group-hover:rotate-45 transition ease-in-out duration-500" />
                            )}
                        </Link>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default CertificatesCard;
