"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import type { ImageAsset } from "@/content/site";

interface SafeImageProps {
  image: ImageAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  style?: CSSProperties;
}

export function SafeImage({
  image,
  className = "",
  sizes,
  priority = false,
  fill = false,
  style,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const imageStyle = {
    ...style,
    "--image-focal-point": image.focalPoint ?? "50% 50%",
    "--image-mobile-focal-point":
      image.mobileFocalPoint ?? image.focalPoint ?? "50% 50%",
  } as CSSProperties;

  return (
    <span
      className={`safe-image ${fill ? "safe-image--fill" : ""} ${className}`.trim()}
      data-image-state={failed ? "fallback" : "ready"}
    >
      {failed ? (
        <span className="safe-image__fallback" role="img" aria-label={`${image.alt} — image unavailable`}>
          <span className="safe-image__fallback-mark" aria-hidden="true" />
        </span>
      ) : (
        // Local responsive assets are used deliberately because this runtime's
        // image optimizer is not available in every preview environment.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes={sizes}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          style={imageStyle}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
