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
    title: 'Muhammad Jamal Luthfi - Fullstack Developer Portfolio',
    description:
        'Fullstack developer based in Jombang, Indonesia. I build fast, accessible web apps with React, Next.js, TypeScript and Vue, backed by hands-on QA experience.',
    ogImageAlt: 'Muhammad Jamal Luthfi, Fullstack Developer portfolio',
    projects: {
        title: 'Projects - Web Development Portfolio',
        description:
            'Web projects built with React, Next.js, Vue, TypeScript and Tailwind CSS, with an emphasis on responsive layouts and measured web performance.',
        ogImageAlt: 'Jamal Luthfi projects, web development portfolio',
    },
    experiences: {
        title: 'Professional Experience - Fullstack Developer Career',
        description:
            'Seven years from IT support to fullstack engineering. Roles, responsibilities and technical contributions across frontend, QA and infrastructure work.',
        ogImageAlt: 'Jamal Luthfi professional experience and career path',
    },
    certificates: {
        title: 'Certifications & Achievements - Professional Development',
        description:
            'Certifications in web development, frontend frameworks, networking and cloud fundamentals, evidencing continuous self-directed learning since 2019.',
        ogImageAlt: 'Jamal Luthfi certifications and professional development',
    },
};

/**
 * Indonesian metadata messages
 */
const idMessages: MetadataMessages = {
    title: 'Muhammad Jamal Luthfi - Portofolio Fullstack Developer',
    description:
        'Fullstack developer asal Jombang, Indonesia. Membangun aplikasi web yang cepat dan mudah diakses dengan React, Next.js, TypeScript, dan Vue.',
    ogImageAlt: 'Muhammad Jamal Luthfi, portofolio Fullstack Developer',
    projects: {
        title: 'Karya Pribadi - Portofolio Pengembangan Web',
        description:
            'Proyek web yang dibangun dengan React, Next.js, Vue, TypeScript, dan Tailwind CSS, dengan fokus pada tata letak responsif dan performa web.',
        ogImageAlt: 'Proyek Jamal Luthfi, portofolio pengembangan web',
    },
    experiences: {
        title: 'Pengalaman Profesional - Karier Fullstack Developer',
        description:
            'Tujuh tahun dari IT support hingga fullstack engineering. Peran, tanggung jawab, dan kontribusi teknis di bidang frontend, QA, dan infrastruktur.',
        ogImageAlt: 'Pengalaman profesional Jamal Luthfi dan jalur karier',
    },
    certificates: {
        title: 'Sertifikasi & Pencapaian - Pengembangan Profesional',
        description:
            'Sertifikasi di bidang pengembangan web, framework frontend, jaringan, dan dasar cloud sebagai bukti pembelajaran mandiri sejak 2019.',
        ogImageAlt: 'Sertifikasi Jamal Luthfi dan pengembangan profesional',
    },
};

/**
 * Japanese metadata messages
 */
const jaMessages: MetadataMessages = {
    title: 'Muhammad Jamal Luthfi - フルスタック開発者ポートフォリオ',
    description:
        'インドネシア・ジョンバン拠点のフルスタック開発者。React、Next.js、TypeScript、Vueで高速かつアクセシブルなWebアプリを構築します。',
    ogImageAlt: 'Muhammad Jamal Luthfi、フルスタック開発者ポートフォリオ',
    projects: {
        title: 'プロジェクト - Web開発ポートフォリオ',
        description:
            'React、Next.js、Vue、TypeScript、Tailwind CSSで構築したWebプロジェクト。レスポンシブなレイアウトとWebパフォーマンスを重視しています。',
        ogImageAlt: 'Jamal Luthfi プロジェクト - Web開発ポートフォリオ',
    },
    experiences: {
        title: '職務経験 - フルスタック開発者のキャリア',
        description:
            'ITサポートからフルスタックエンジニアリングまでの7年間。フロントエンド、QA、インフラ領域での役割と技術的貢献をご紹介します。',
        ogImageAlt: 'Jamal Luthfi 職務経験 - フルスタック開発者のキャリアパス',
    },
    certificates: {
        title: '資格と実績 - 専門能力開発',
        description:
            'Web開発、フロントエンドフレームワーク、ネットワーク、クラウド基礎の資格。2019年から継続している独学の記録です。',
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
