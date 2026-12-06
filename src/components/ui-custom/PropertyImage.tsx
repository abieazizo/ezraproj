"use client";

import FallbackImage from "@/components/ui-custom/FallbackImage";

interface PropertyImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export default function PropertyImage({ src, alt, fill, width, height, className, sizes, priority }: PropertyImageProps) {
  return (
    <FallbackImage
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      fallbackVariant="property"
      className={className}
      sizes={sizes}
      priority={priority}
    />
  );
}
