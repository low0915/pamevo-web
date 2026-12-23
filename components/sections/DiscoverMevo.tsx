"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PlayIcon, XIcon } from "@phosphor-icons/react";

/**
 * "Discover Mevo" — two landscape video cards side by side. Each shows a
 * poster frame cropped to landscape (`object-cover`); pressing the play
 * overlay opens a lightbox that plays the video with sound and controls.
 *
 * The videos are portrait originals. The cards crop them to 16 / 9 so the
 * section reads as a clean landscape row; the lightbox plays the full frame.
 *
 * When only one video is configured the grid still centres it at half width
 * on desktop and full width on mobile, so the layout holds until the second
 * clip is dropped in.
 */

type VideoEntry = {
  src: string;
  poster: string;
  alt: string;
};

const VIDEOS: VideoEntry[] = [
  {
    src: "/mevo-door-window-systems.mp4",
    poster: "/mevo-door-window-systems-poster.jpg",
    alt: "PA Projects systems door and window presentation",
  },
  {
    src: "/mevo-window-installation.mp4",
    poster: "/mevo-window-installation-poster.jpg",
    alt: "PA Projects and MEVO Malaysia company introduction",
  },
];

export function DiscoverMevo() {
  const [playing, setPlaying] = useState<VideoEntry | null>(null);

  return (
    <section
      aria-labelledby="discover-mevo-heading"
      className="relative overflow-hidden bg-bg px-6 pt-20 pb-20 md:px-8 md:pt-28 md:pb-28 lg:px-10"
    >
      {/* Soft blue glow, same asset as WhyMevo */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[120%] -translate-x-1/2 -translate-y-1/2 bg-[url(/why-mevo-glow.svg)] bg-[length:100%_100%] bg-no-repeat opacity-60"
      />
      <h2
        id="discover-mevo-heading"
        className="text-center text-[clamp(1.75rem,3.2vw,3.25rem)] leading-[1.05] font-medium tracking-tight text-ink"
      >
        Discover Mevo
      </h2>

      <div
        className={`mx-auto mt-10 grid max-w-7xl gap-6 md:mt-14 ${
          VIDEOS.length === 1
            ? "grid-cols-1 max-w-xl"
            : "grid-cols-1 md:grid-cols-2"
        }`}
      >
        {VIDEOS.map((v) => (
          <VideoCard key={v.src} video={v} onPlay={() => setPlaying(v)} />
        ))}
      </div>

      <VideoLightbox
        video={playing}
        onClose={() => setPlaying(null)}
      />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */

function VideoCard({
  video,
  onPlay,
}: {
  video: VideoEntry;
  onPlay: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={`Play: ${video.alt}`}
      onClick={onPlay}
      className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      {/* Poster as a <video> element so the browser can decode the poster
          attribute natively, and we get `object-cover` cropping the portrait
          frame into a landscape card. No `autoPlay`, no `src` load. */}
      <video
        poster={video.poster}
        muted
        playsInline
        preload="none"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />

      {/* Play overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-transform duration-200 ease-out group-hover:scale-110 md:size-20">
          <PlayIcon size={28} weight="fill" className="ml-1" />
        </span>
      </div>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Lightbox                                                           */
/* ------------------------------------------------------------------ */

/**
 * A modal dialog that plays one video at a time. Clicking the backdrop (the
 * dark area outside the video) or pressing Esc or the close button closes it.
 *
 * Unlike the hero's full-screen player this one stays inside the page: a
 * centred dialog with a dark backdrop, so the section behind it is still
 * visible at the edges. That feels right for a mid-page section where going
 * full screen would be a heavier gesture than the content calls for.
 */
function VideoLightbox({
  video,
  onClose,
}: {
  video: VideoEntry | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const videoEl = useRef<HTMLVideoElement>(null);

  const close = useCallback(() => {
    dialog.current?.close();
  }, []);

  /* Open / close in sync with the `video` prop. */
  useEffect(() => {
    const d = dialog.current;
    const v = videoEl.current;
    if (!d || !v) return;

    if (video) {
      v.src = video.src;
      v.poster = video.poster;
      v.currentTime = 0;
      v.muted = false;
      d.showModal();
      v.play().catch(() => {
        // Autoplay with sound blocked — fall back to muted.
        v.muted = true;
        v.play().catch(() => {});
      });
    } else if (d.open) {
      v.pause();
      d.close();
    }
  }, [video]);

  return (
    <dialog
      ref={dialog}
      aria-label={video?.alt ?? "Video player"}
      onClose={() => {
        videoEl.current?.pause();
        onClose();
      }}
      /* The backdrop click: clicking outside the dialog element itself
         (the dark area) closes it. `onClick` on a <dialog> fires for
         clicks on both the element and its `::backdrop`; checking whether
         the target is the dialog itself catches only the backdrop area,
         because children are their own targets. */
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      className="m-auto h-auto max-h-[90dvh] w-auto max-w-[min(90vw,1200px)] cursor-auto overflow-hidden rounded-2xl bg-black p-0 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex open:items-center open:justify-center"
    >
      <div className="relative w-full">
        <video
          ref={videoEl}
          controls
          playsInline
          preload="none"
          className="block max-h-[90dvh] w-full"
        />
        <button
          type="button"
          aria-label="Close video"
          onClick={close}
          className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-[background-color,scale] duration-150 ease-out hover:bg-black/70 active:scale-95 md:top-4 md:right-4 md:size-11"
        >
          <XIcon size={18} weight="bold" />
        </button>
      </div>
    </dialog>
  );
}
