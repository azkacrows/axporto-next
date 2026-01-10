import type { Locale } from '@/types';
import type { MetadataMessages } from '@/types/lib/metadata';

/**
 * Metadata messages structure
 */

export type { MetadataMessages } from '@/types/lib/metadata';

/**
 * English metadata messages
 */
const enMessages: MetadataMessages = {
    title: 'Muhammad Jamal Luthfi - Frontend Developer Portfolio',
    description:
        'Experienced Frontend Developer specializing in building responsive, high-performance web applications. Expert in React, Next.js, TypeScript, and modern web technologies. View my portfolio of projects, professional experience, and certifications.',
    ogImageAlt: 'Muhammad Jamal Luthfi - Frontend Developer Portfolio | React & Next.js Expert',
    projects: {
        title: 'Projects - Web Development Portfolio',
        description:
            'Explore my portfolio of web development projects featuring modern web applications, UI components, and frontend solutions built with React, Next.js, TypeScript, and Tailwind CSS. Demonstrating expertise in responsive design and web performance optimization.',
        ogImageAlt: 'Jamal Luthfi Projects - Web Development Portfolio Showcase',
    },
    experiences: {
        title: 'Professional Experience - Frontend Developer Career',
        description:
            'Comprehensive overview of my professional journey as a Frontend Developer. Detailed insights into roles, responsibilities, technical contributions, and career growth across various web development projects and organizations.',
        ogImageAlt: 'Jamal Luthfi Professional Experience - Frontend Developer Career Path',
    },
    certificates: {
        title: 'Certifications & Achievements - Professional Development',
        description:
            'Professional certifications and achievements showcasing continuous learning in web development, frontend technologies, and software engineering. Evidence of completed training programs and skill development in React, Next.js, and modern web standards.',
        ogImageAlt:
            'Jamal Luthfi Certifications - Professional Development & Learning Achievements',
    },
};

/**
 * Indonesian metadata messages
 */
const idMessages: MetadataMessages = {
    title: 'Muhammad Jamal Luthfi - Portofolio Frontend Developer',
    description:
        'Frontend Developer berpengalaman yang berspesialisasi dalam membangun aplikasi web responsif dan berkinerja tinggi. Ahli dalam React, Next.js, TypeScript, dan teknologi web modern. Lihat portofolio proyek, pengalaman profesional, dan sertifikasi saya.',
    ogImageAlt: 'Muhammad Jamal Luthfi - Portofolio Frontend Developer | Ahli React & Next.js',
    projects: {
        title: 'Karya Pribadi - Portofolio Pengembangan Web',
        description:
            'Jelajahi portofolio proyek pengembangan web saya yang menampilkan aplikasi web modern, komponen UI, dan solusi frontend yang dibangun dengan React, Next.js, TypeScript, dan Tailwind CSS. Mendemonstrasikan keahlian dalam desain responsif dan optimasi performa web.',
        ogImageAlt: 'Proyek Jamal Luthfi - Showcase Portofolio Pengembangan Web',
    },
    experiences: {
        title: 'Pengalaman Profesional - Karier Frontend Developer',
        description:
            'Gambaran komprehensif perjalanan profesional saya sebagai Frontend Developer. Wawasan detail tentang peran, tanggung jawab, kontribusi teknis, dan pertumbuhan karier di berbagai proyek pengembangan web dan organisasi.',
        ogImageAlt: 'Pengalaman Profesional Jamal Luthfi - Jalur Karier Frontend Developer',
    },
    certificates: {
        title: 'Sertifikasi & Pencapaian - Pengembangan Profesional',
        description:
            'Sertifikasi profesional dan pencapaian yang menunjukkan pembelajaran berkelanjutan dalam pengembangan web, teknologi frontend, dan rekayasa perangkat lunak. Bukti program pelatihan yang telah diselesaikan dan pengembangan keterampilan dalam React, Next.js, dan standar web modern.',
        ogImageAlt: 'Sertifikasi Jamal Luthfi - Pengembangan Profesional & Pencapaian Pembelajaran',
    },
};

/**
 * Japanese metadata messages
 */
const jaMessages: MetadataMessages = {
    title: 'Muhammad Jamal Luthfi - フロントエンド開発者ポートフォリオ',
    description:
        '経験豊富なフロントエンド開発者として、レスポンシブで高性能なWebアプリケーションの構築を専門としています。React、Next.js、TypeScript、最新のWeb技術のエキスパート。プロジェクト、職務経験、資格をご覧ください。',
    ogImageAlt:
        'Muhammad Jamal Luthfi - フロントエンド開発者ポートフォリオ | React & Next.jsエキスパート',
    projects: {
        title: 'プロジェクト - Web開発ポートフォリオ',
        description:
            'React、Next.js、TypeScript、Tailwind CSSで構築された最新のWebアプリケーション、UIコンポーネント、フロントエンドソリューションを特徴とするWeb開発プロジェクトのポートフォリオをご覧ください。レスポンシブデザインとWebパフォーマンス最適化の専門知識を実証しています。',
        ogImageAlt: 'Jamal Luthfi プロジェクト - Web開発ポートフォリオショーケース',
    },
    experiences: {
        title: '職務経験 - フロントエンド開発者のキャリア',
        description:
            'フロントエンド開発者としての私の職業的な歩みの包括的な概要。さまざまなWeb開発プロジェクトや組織における役割、責任、技術的貢献、キャリアの成長に関する詳細な洞察。',
        ogImageAlt: 'Jamal Luthfi 職務経験 - フロントエンド開発者のキャリアパス',
    },
    certificates: {
        title: '資格と実績 - 専門能力開発',
        description:
            'Web開発、フロントエンド技術、ソフトウェアエンジニアリングにおける継続的な学習を示す専門資格と実績。React、Next.js、最新のWeb標準における完了したトレーニングプログラムとスキル開発の証明。',
        ogImageAlt: 'Jamal Luthfi 資格 - 専門能力開発と学習実績',
    },
};

/**
 * Metadata messages by locale
 */
const metadataMessages: Record<Locale, MetadataMessages> = {
    en: enMessages,
    id: idMessages,
    ja: jaMessages,
};

/**
 * Get metadata messages for a specific locale
 */
export async function getMetadataMessages(locale: Locale): Promise<MetadataMessages> {
    return metadataMessages[locale];
}

/**
 * Get metadata messages synchronously
 */
export function getMetadataMessagesSync(locale: Locale): MetadataMessages {
    return metadataMessages[locale];
}
