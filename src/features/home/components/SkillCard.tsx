'use client';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/shared';
import { Separator } from '@/components/ui';
import { Icon } from '@iconify/react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useTranslations } from 'next-intl';

interface SkillCardProps {
    title: string;
    skills: string[];
    icon: string[];
}

const SkillCard = ({ title, skills, icon }: SkillCardProps) => {
    const t = useTranslations('skillStack');
    const translationKey = title.toLowerCase() === 'frameworks' ? 'framework' : title.toLowerCase();
    return (
        <Card
            className="col-span-1 row-span-1 flex flex-col items-start justify-start rounded-2xl px-5 py-6 h-60 w-[17.125rem] group"
            variant="hoverZoom"
        >
            <Separator className="border-1 group-hover:border-1 group-hover:border-accent/50 data-[orientation=horizontal]:w-[35%] mb-2" />
            <CardContent className="px-0 w-full h-full">
                <CardTitle className="text-2xl font-semibold pb-2">{t(translationKey)}</CardTitle>
                <CardDescription className="flex flex-row flex-wrap items-center gap-2 text-foreground/75 group-hover:text-background">
                    {skills.map((skill, index) => (
                        <Tooltip key={skill}>
                            <TooltipTrigger asChild>
                                <div className="cursor-pointer">
                                    <Icon
                                        icon={icon?.[index]}
                                        className="size-10 p-1 border-2 border-accent-foreground/25 group-hover:border-accent/50 transition-colors"
                                    />
                                </div>
                            </TooltipTrigger>
                            <TooltipContent side="bottom" align="center" className="bg-background">
                                <p className="text-sm text-white">{skill}</p>
                            </TooltipContent>
                        </Tooltip>
                    ))}
                </CardDescription>
            </CardContent>
        </Card>
    );
};

export default SkillCard;
