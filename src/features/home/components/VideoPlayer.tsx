'use client';

import { useRef, useState, useEffect } from 'react';
import VideoJS from '@/components/shared/VideoJS';
import videojs from 'video.js';

type VideoJsPlayer = ReturnType<typeof videojs>;

interface VideoPlayerProps {
    listVideo: readonly string[];
    isVisible: boolean;
}

const VideoPlayer = ({ listVideo, isVisible }: VideoPlayerProps) => {
    const playerRef = useRef<VideoJsPlayer | null>(null);
    // Use ref to persist the selected video across renders
    const selectedVideoRef = useRef<string | null>(null);
    const [currentVideo, setCurrentVideo] = useState<string | null>(null);
    const [isPlayerReady, setIsPlayerReady] = useState(false);

    // Get a random video from the list
    const getRandomVideo = (videos: readonly string[]): string => {
        if (!videos || videos.length === 0) return '';
        const randomIndex = Math.floor(Math.random() * videos.length);
        return videos[randomIndex];
    };

    // Handle player ready event
    const handlePlayerReady = (player: VideoJsPlayer) => {
        if (!player) return;

        playerRef.current = player;
        setIsPlayerReady(true);

        // Play the video if it's visible
        if (isVisible) {
            // Small delay to ensure player is fully initialized
            setTimeout(() => {
                const currentPlayer = playerRef.current;
                if (currentPlayer) {
                    currentPlayer.muted(true);
                    currentPlayer.play()?.catch((error: Error) => {
                        console.warn('Auto-play prevented:', error);
                    });
                }
            }, 100);
        }
    };

    // Handle visibility changes
    useEffect(() => {
        if (!isPlayerReady || !playerRef.current) return;

        const player = playerRef.current;

        // Check if player is still valid and not disposed
        const isPlayerValid = player && !player.isDisposed && !player.isDisposed();
        if (!isPlayerValid) return;

        try {
            if (isVisible) {
                player.muted(true);
                player.play()?.catch((error: Error) => {
                    console.warn('Auto-play prevented:', error);
                });
            } else {
                player.pause();
            }
        } catch (error) {
            console.error('Error controlling video playback:', error);
        }
    }, [isVisible, isPlayerReady]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (playerRef.current) {
                try {
                    const player = playerRef.current;
                    if (player && (!player.isDisposed || !player.isDisposed())) {
                        try {
                            player.pause();
                        } catch {
                            // Ignore errors during pause on cleanup
                        }
                        try {
                            player.dispose();
                        } catch (e) {
                            console.error('Error disposing player:', e);
                        }
                    }
                } catch (error) {
                    console.error('Error during player cleanup:', error);
                } finally {
                    playerRef.current = null;
                }
            }
        };
    }, []);

    // Initialize with a random video only once on mount
    useEffect(() => {
        if (listVideo.length === 0) return;

        // Try to restore from localStorage first
        const storedVideo =
            typeof window !== 'undefined' ? localStorage.getItem('selectedVideo') : null;

        let video: string;

        if (storedVideo && listVideo.includes(storedVideo)) {
            // Use stored video if it's still in the list
            video = storedVideo;
        } else if (selectedVideoRef.current) {
            // Use ref if available
            video = selectedVideoRef.current;
        } else {
            // Select a new random video
            video = getRandomVideo(listVideo);
        }

        selectedVideoRef.current = video; // Persist in ref
        setCurrentVideo(video);

        // Save to localStorage
        if (typeof window !== 'undefined') {
            localStorage.setItem('selectedVideo', video);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Run only once on mount

    // VideoJS options
    const videoJsOptions = {
        autoplay: false,
        controls: false,
        responsive: true,
        loop: true,
        muted: true,
        fluid: true,
        aspectRatio: '16:9',
        sources: currentVideo
            ? [
                  {
                      src: currentVideo,
                      type: 'video/mp4',
                  },
              ]
            : [],
    };

    if (!currentVideo) return null;

    return (
        <VideoJS
            options={videoJsOptions}
            onReady={handlePlayerReady}
            className="w-full flex items-center justify-center rounded-lg overflow-hidden"
        />
    );
};

export default VideoPlayer;
