import Image from 'next/image';
import imageLoader from '@/lib/image-loader';

const Photo = ({ source }: { source: string }) => {
    return (
        <div className="w-full max-w-50 sm:max-w-60 lg:max-w-70 lg:mr-2">
            <div className="relative w-full">
                <Image
                    className="w-full h-auto rounded-lg shadow-lg"
                    alt="Profile photo of Jamal, Full-stack Developer"
                    src={source}
                    width={280}
                    height={420}
                    priority
                    sizes="(max-width: 640px) 200px, (max-width: 1024px) 240px, 280px"
                    unoptimized
                    loader={imageLoader}
                    fetchPriority="high"
                />
            </div>
        </div>
    );
};

export default Photo;
