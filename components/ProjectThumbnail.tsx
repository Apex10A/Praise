import Image from "next/image";
import ProjectVideo from "@/components/ProjectVideo";
import { cn } from "@/lib/utils";

interface ProjectThumbnailProps {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
  /** A clip to play over the screenshot, and the project name for its pause button. */
  video?: { src: string; title: string };
}

export default function ProjectThumbnail({
  src,
  alt,
  sizes,
  preload = false,
  className,
  video,
}: ProjectThumbnailProps) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden border-[3px] border-pitch bg-white",
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        preload={preload}
        sizes={sizes}
        className="object-cover object-top"
      />
      {video && <ProjectVideo src={video.src} title={video.title} />}
    </div>
  );
}
