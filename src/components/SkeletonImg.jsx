import { useEffect, useRef, useState } from "react";

// Reusable image wrapper that shows a smooth shimmer skeleton until the icon finishes loading
const SkeletonImg = ({
  src,
  alt = "",
  className = "",
  wrapperClassName = "",
  skeletonClassName = "rounded-2xl",
  width,
  height,
  loading = "eager",
  decoding = "async",
  draggable = false,
}) => {
  const imgRef = useRef(null);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [errorSrc, setErrorSrc] = useState(null);

  // Handle already-cached images where `onLoad` may fire before React attaches listeners
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoadedSrc(src);
    }
  }, [src]);

  const isLoaded = loadedSrc === src;
  const hasError = errorSrc === src;

  return (
    <span className={`relative inline-flex items-center justify-center ${wrapperClassName}`}>
      {(!isLoaded || hasError) && (
        <span
          aria-hidden='true'
          className={`skeleton-shimmer absolute inset-0 pointer-events-none ${skeletonClassName}`}
        />
      )}
      {!hasError && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          draggable={draggable}
          onLoad={() => setLoadedSrc(src)}
          onError={() => setErrorSrc(src)}
          className={`${className} transition-opacity duration-300 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </span>
  );
};

export default SkeletonImg;
