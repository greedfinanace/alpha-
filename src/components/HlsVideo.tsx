import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';

type HlsVideoProps = React.HTMLProps<HTMLVideoElement> & {
  src: string;
};

export function HlsVideo(props: HlsVideoProps) {
  const { src, autoPlay, ...rest } = props;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        capLevelToPlayerSize: true,
        maxBufferLength: 30,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (autoPlay) {
          video.play().catch(() => {
            // Auto-play was prevented
          });
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // For Safari
      video.src = src;
      video.addEventListener('loadedmetadata', () => {
        if (autoPlay) {
          video.play().catch(() => {
            // Auto-play was prevented
          });
        }
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src, autoPlay]);

  return <video ref={videoRef} autoPlay={autoPlay} {...rest} />;
}
