"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";
import { Home, User, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type FallbackVariant = "property" | "agent" | "generic";

interface FallbackImageProps extends Omit<ImageProps, "onError"> {
  fallbackVariant?: FallbackVariant;
  fallbackClassName?: string;
}

const fallbackIcons = {
  property: Home,
  agent: User,
  generic: ImageIcon,
};

export default function FallbackImage({
  fallbackVariant = "generic",
  fallbackClassName,
  className,
  alt,
  fill,
  width,
  height,
  ...props
}: FallbackImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const Icon = fallbackIcons[fallbackVariant];
    return (
      <div
        className={cn(
          "bg-brand-cream flex items-center justify-center",
          fill && "absolute inset-0",
          fallbackClassName,
          className
        )}
        style={!fill ? { width: width as number, height: height as number } : undefined}
        role="img"
        aria-label={alt}
      >
        <Icon
          className={cn(
            "text-brand-gold/40",
            fallbackVariant === "agent" ? "w-8 h-8" : "w-10 h-10"
          )}
        />
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
