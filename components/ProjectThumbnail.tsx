import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProjectThumbnailProps {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}

export default function ProjectThumbnail({
  src,
  alt,
  sizes,
  preload = false,
  className,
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
    </div>
  );
}
