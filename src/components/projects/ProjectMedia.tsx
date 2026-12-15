"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IoPlay } from "react-icons/io5";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

type ProjectMediaProps = {
  project: Project;
  /**
   * "preview": card thumbnail; the muted demo plays on hover, or while on screen on touch devices.
   * "showcase": large player on the project page with controls.
   */
  variant: "preview" | "showcase";
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export function ProjectMedia({ project, variant, priority, sizes, className }: ProjectMediaProps) {
  const { cover, video } = project.media;
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Touch devices can't hover: play previews while they're mostly on screen.
  // Showcase players autoplay (muted) on screen too. Both honour reduced motion.
  useEffect(() => {
    const el = containerRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (reducedMotion || (variant === "preview" && canHover)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) vid.play().catch(() => {});
        else vid.pause();
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [variant]);

  const startPreview = () => {
    if (variant !== "preview" || !videoRef.current) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    videoRef.current.play().catch(() => {});
  };

  const stopPreview = () => {
    if (variant !== "preview" || !videoRef.current) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    videoRef.current.pause();
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={startPreview}
      onPointerLeave={stopPreview}
      className={cn("relative aspect-video w-full overflow-hidden bg-neutral-900", className)}
    >
      <Image
        src={cover}
        alt={`${project.name} screenshot`}
        fill
        priority={priority}
        sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
        className={cn(
          "object-cover object-top transition-all duration-700",
          variant === "preview" && "group-hover:scale-[1.03]",
          playing && "opacity-0",
        )}
      />

      {video && (
        <video
          ref={videoRef}
          src={video}
          poster={cover}
          muted
          loop
          playsInline
          preload={variant === "showcase" ? "metadata" : "none"}
          controls={variant === "showcase"}
          aria-label={`${project.name} feature walkthrough`}
          onPlaying={() => setPlaying(true)}
          onPause={() => variant === "preview" && setPlaying(false)}
          className={cn(
            "absolute inset-0 size-full object-cover object-top transition-opacity duration-500",
            variant === "preview" && !playing && "opacity-0",
          )}
        />
      )}

      {variant === "preview" && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-white">
            <span className="rounded-full bg-white/15 px-2.5 py-1 backdrop-blur-sm">{project.type}</span>
            <span className="rounded-full bg-white/15 px-2.5 py-1 backdrop-blur-sm">{project.platform}</span>
            {video && (
              <span
                className={cn(
                  "ml-auto inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 backdrop-blur-sm transition-opacity",
                  playing && "opacity-0",
                )}
              >
                <IoPlay /> Demo
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
