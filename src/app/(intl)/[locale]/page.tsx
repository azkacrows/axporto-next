import { Home, About, Skill, Projects, Testimony } from '@/features/home/sections';

export default async function HomePage() {
    return (
        <main className="w-full min-h-[calc(100vh-48px)]">
            <Home />
            <About />
            <Skill />
            <Projects />
            <Testimony />
        </main>
    );
}
