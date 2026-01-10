'use client';

import React, { useRef, useEffect } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';

// Type for the video.js player instance
type VideoJsPlayer = ReturnType<typeof videojs>;

// Type for the player options
interface VideoJsPlayerOptions {
    autoplay?: boolean | 'play' | 'muted' | 'any' | undefined;
    controls?: boolean;
    fluid?: boolean;
    aspectRatio?: string;
    loop: boolean;
    responsive?: boolean;
    sources?: Array<{
        src: string;
        type: string;
    }>;
    [key: string]: unknown;
}

interface VideoJSProps {
    options: VideoJsPlayerOptions;
    onReady?: (player: VideoJsPlayer) => void;
    className?: string;
}

const VideoJS: React.FC<VideoJSProps> = ({ options, onReady, className = '' }) => {
    const videoRef = useRef<HTMLDivElement>(null);
    const playerRef = useRef<VideoJsPlayer | null>(null);

    useEffect(() => {
        // Make sure Video.js player is only initialized once
        if (!playerRef.current && videoRef.current) {
            // Create video element
            const videoElement = document.createElement('video-js');
            videoRef.current.appendChild(videoElement);

            // Initialize player
            const player = videojs(videoElement, options, function () {
                onReady?.(this);
            });
            playerRef.current = player;

            // Add error handling
            player.on('error', () => {
                console.error('VideoJS Player Error:', player.error());
            });
        } else if (playerRef.current) {
            // Update player when options change
            const player = playerRef.current;
            if (options.autoplay !== undefined) {
                player.autoplay(options.autoplay);
            }
            if (options.sources) {
                player.src(options.sources);
            }
        }

        // Cleanup function
        return () => {
            const player = playerRef.current;
            if (player) {
                if (!player.isDisposed()) {
                    player.dispose();
                }
                playerRef.current = null;
            }
        };
    }, [options, onReady]);

    return <div data-vjs-player className={className} ref={videoRef}></div>;
};

export default VideoJS;
