'use client';
import { useTranslations } from 'next-intl';
import { PageBadges } from '@/components/shared';
import SkillCard from '@/features/home/components/SkillCard';
import skillData from '@/data/skillList.json';

const Skill = () => {
    const t = useTranslations('skill');
    return (
        <div className="w-full h-full flex flex-col items-center justify-start min-h-[calc(100vh-10rem)] my-8 mx-auto">
            <PageBadges pageName="Skill Sections" />
            <div className="w-full h-full flex flex-col lg:flex-row mx-auto lg:mt-2">
                <div className="w-full lg:w-5/12 h-full flex flex-col items-center lg:items-start mb-10 lg:mb-0 ">
                    <div className="w-full h-full flex flex-col text-center lg:text-start gap-2">
                        <h1 className="text-[clamp(2rem,5vw,5rem)] text-center lg:text-start text-pretty md:text-balance font-medium">
                            {t('tagline')}
                        </h1>
                        <p className="font-light text-muted-foreground text-sm sm:text-base md:text-lg text-pretty md:text-balance">
                            {t('description')}
                        </p>
                    </div>
                </div>
                <div className="w-full lg:w-7/12 h-full mb-2">
                    <div className="w-fit h-fit grid grid-cols-1 sm:grid-cols-2 grid-rows-4 sm:grid-rows-2 gap-4 mx-auto">
                        {skillData.SkillList.map((skill) => (
                            <SkillCard
                                key={skill.title}
                                title={skill.title}
                                skills={skill.skills}
                                icon={skill.icons}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Skill;
