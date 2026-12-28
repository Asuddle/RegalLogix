import { useEffect, useRef } from "react";

/** Silent looping recording. Plays only while on screen; with reduced motion it waits for the play button. */
export default function DemoVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // play() rejects if the browser blocks autoplay; the controls still work.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="aspect-[16/10] w-full rounded-[20px] border border-fg/10 bg-surface object-cover"
      src={src}
      poster={poster}
      aria-label={label}
      width={1280}
      height={800}
      muted
      loop
      playsInline
      controls
      preload="none"
    />
  );
}
