'use client';
import { Card, CardFooter, CardContent, CardDescription, CardTitle } from '@/components/shared';
import { Badge, Button } from '@/components/ui';
import imageLoader from '@/lib/image-loader';
import { useMediaQuery } from '@/hooks';
import Image from 'next/image';
import Link from 'next/link';

type PortfoliosCardProps = {
    title: string;
    desc: string;
    techStack: string[];
    image?: string;
    demo?: string;
    source?: string;
    type: string;
};

export default function ProjectsCard({
    title = 'The place is close to Barceloneta',
    desc = 'bus stop just 2 min by walk and near to "Naviglio" where you can enjoy the main night life in Barcelona.',
    techStack = ['React', 'Node.js', 'Next.js', 'Typescript', 'Javascript', 'Tailwind CSS'],
    image = '/assets/Placeholder.png',
    demo,
    source,
    type = 'web',
}: PortfoliosCardProps) {
    const { isMobile } = useMediaQuery();
    const sortedTechStack = [...techStack].sort((a, b) => a.length - b.length);
    const maxVisible = isMobile ? 3 : 4;
    const hasMoreThanMax = sortedTechStack.length > maxVisible;
    const visibleTechs = hasMoreThanMax ? sortedTechStack.slice(0, maxVisible) : sortedTechStack;
    const hiddenCount = sortedTechStack.length - visibleTechs.length;
    return (
        <Card className="relative flex flex-col mt-6 text-card-foreground shadow-md h-108 bg-clip-border rounded-xl w-full min-w-81.75 max-w-96">
            <div className="relative w-full min-w-74 max-w-87 h-56 mx-4 -mt-6 overflow-hidden shadow-lg bg-clip-border rounded-xl">
                <Image
                    className="w-full h-56 object-cover"
                    src={image}
                    alt="card-image"
                    fill
                    loader={imageLoader}
                />
                <Badge
                    variant={'secondary'}
                    className="absolute top-2 right-2 font-light rounded-md"
                >
                    {type}
                </Badge>
            </div>
            <CardContent className="p-4 sm:p-6 min-w-full">
                <CardTitle className="w-full mb-3 text-xl antialiased leading-snug tracking-normal line-clamp-1">
                    {title}
                </CardTitle>
                <CardDescription className="w-full antialiased font-light leading-relaxed line-clamp-2 max-h-12">
                    {desc}
                </CardDescription>
                {/* badge */}
                <div className="inline-flex w-full items-center gap-2 mt-6 group">
                    {visibleTechs.map((tech, index) => (
                        <Badge
                            variant={'outline'}
                            key={`${tech}-${index}`}
                            className="cursor-pointer rounded-sm border border-white/5 transition-colors px-2 py-1 hover:opacity-100 group-hover:opacity-70 text-xs text-muted-foreground hover:text-foreground"
                        >
                            {tech}
                        </Badge>
                    ))}

                    {hiddenCount > 0 && (
                        <Badge
                            variant={'outline'}
                            className="cursor-pointer rounded-sm border border-white/5 transition-colors px-2 py-1 hover:opacity-100 group-hover:opacity-70 text-xs text-muted-foreground hover:text-foreground"
                        >
                            +{hiddenCount}
                        </Badge>
                    )}
                </div>
            </CardContent>
            <CardFooter className="pb-4 gap-4 min-w-full">
                {demo && (
                    <Button
                        variant={'ghost'}
                        size={'sm'}
                        className="align-middle shrink w-full font-semibold text-center text-sm py-2 px-6 rounded-sm"
                        type="button"
                        asChild
                    >
                        <Link target="_blank" href={demo}>
                            View Project
                        </Link>
                    </Button>
                )}
                {source && (
                    <Button
                        size={'sm'}
                        className="align-middle shrink w-full font-semibold text-center text-sm py-2 px-6 rounded-sm"
                        type="button"
                        asChild
                    >
                        <Link target="_blank" href={source}>
                            Source Code
                        </Link>
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}
