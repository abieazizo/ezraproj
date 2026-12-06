"use client";

import FallbackImage from "@/components/ui-custom/FallbackImage";

interface AgentPhotoProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
}

export default function AgentPhoto({ src, alt, fill, width, height, className, sizes }: AgentPhotoProps) {
  return (
    <FallbackImage
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      fallbackVariant="agent"
      className={className}
      sizes={sizes}
    />
  );
}
