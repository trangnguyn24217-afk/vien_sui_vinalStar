import React, { useEffect, useRef, useState } from 'react';
import type { ResponsiveImageAsset } from '../constants/mediaManifest';
import {
  getNextImageFallbackStage,
  getPictureWrapperClass,
  resolveAssetUrl,
  resolveSrcSet,
  type ImageRenderStage,
} from '../utils/assetUrl';

interface ResilientImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string;
  asset?: ResponsiveImageAsset;
  mobileAsset?: ResponsiveImageAsset;
  sizes?: string;
  priority?: boolean;
  tone?: 'editorial' | 'product' | 'none';
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  asset,
  mobileAsset,
  sizes = '(max-width: 767px) 100vw, 1200px',
  priority = false,
  tone = 'editorial',
  alt = '',
  className = '',
  width,
  height,
  loading,
  decoding,
  fetchPriority,
  fallbackLabel,
  style,
  ...rest
}) => {
  const hasResponsiveAsset = Boolean(asset || mobileAsset);
  const [stage, setStage] = useState<ImageRenderStage>(
    hasResponsiveAsset ? 'picture' : 'src-fallback'
  );
  const [loaded, setLoaded] = useState(priority);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const rawSrc = asset?.src ?? mobileAsset?.src ?? src;
  const resolvedSrc = rawSrc ? resolveAssetUrl(rawSrc) : undefined;
  const resolvedWidth = width ?? asset?.width ?? mobileAsset?.width;
  const resolvedHeight = height ?? asset?.height ?? mobileAsset?.height;
  const resolvedLoading = priority ? 'eager' : (loading ?? 'lazy');
  const resolvedDecoding = priority ? 'sync' : (decoding ?? 'async');
  const resolvedFetchPriority = priority ? 'high' : fetchPriority;

  const toneClass =
    tone === 'editorial'
      ? 'vinal-photo-grade'
      : tone === 'product'
        ? 'vinal-product-grade'
        : '';

  const advanceFallback = () => {
    setStage((prev) => getNextImageFallbackStage(prev, hasResponsiveAsset));
  };

  // Recover automatically if an SSR-rendered image failed before React hydrated
  // (for example, if a CDN or server served .avif with a wrong MIME type).
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      if (img.naturalWidth > 0) {
        setLoaded(true);
      } else {
        setStage((prev) => getNextImageFallbackStage(prev, hasResponsiveAsset));
      }
    }
  }, [stage, hasResponsiveAsset, resolvedSrc]);

  if (stage === 'failed' || !resolvedSrc) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'VINALSTAR'}
        className={`flex items-center justify-center bg-[#0D1926] text-white/75 p-6 text-center ${className}`}
      >
        <span className="font-label text-label-sm tracking-wide">
          {fallbackLabel || alt || 'VINALSTAR'}
        </span>
      </div>
    );
  }

  const blurStyle: React.CSSProperties | undefined =
    !priority && asset?.blurDataUrl && !loaded
      ? {
          backgroundImage: `url("${asset.blurDataUrl}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          ...style,
        }
      : style;

  const pictureImgClassName =
    stage === 'picture' && className.includes('absolute')
      ? `${toneClass} ${className.replace(/\babsolute\b/g, '').trim()}`.trim()
      : `${toneClass} ${className}`.trim();

  if (stage === 'webp-direct' && asset) {
    return (
      <img
        ref={imgRef}
        src={resolvedSrc}
        srcSet={resolveSrcSet(asset.webpSrcSet)}
        sizes={sizes}
        alt={alt}
        width={resolvedWidth}
        height={resolvedHeight}
        loading={resolvedLoading}
        decoding={resolvedDecoding}
        fetchPriority={resolvedFetchPriority}
        onLoad={() => setLoaded(true)}
        onError={advanceFallback}
        style={blurStyle}
        className={`${toneClass} ${className}`.trim()}
        {...rest}
      />
    );
  }

  if (stage === 'src-fallback' || !hasResponsiveAsset) {
    return (
      <img
        ref={imgRef}
        src={resolvedSrc}
        alt={alt}
        width={resolvedWidth}
        height={resolvedHeight}
        loading={resolvedLoading}
        decoding={resolvedDecoding}
        fetchPriority={resolvedFetchPriority}
        onLoad={() => setLoaded(true)}
        onError={advanceFallback}
        style={blurStyle}
        className={`${toneClass} ${className}`.trim()}
        {...rest}
      />
    );
  }

  return (
    <picture className={getPictureWrapperClass(className)}>
      {mobileAsset && (
        <>
          <source
            media="(max-width: 767px)"
            type="image/avif"
            srcSet={resolveSrcSet(mobileAsset.avifSrcSet)}
            sizes="100vw"
          />
          <source
            media="(max-width: 767px)"
            type="image/webp"
            srcSet={resolveSrcSet(mobileAsset.webpSrcSet)}
            sizes="100vw"
          />
        </>
      )}
      {asset && (
        <>
          <source
            type="image/avif"
            srcSet={resolveSrcSet(asset.avifSrcSet)}
            sizes={sizes}
          />
          <source
            type="image/webp"
            srcSet={resolveSrcSet(asset.webpSrcSet)}
            sizes={sizes}
          />
        </>
      )}
      <img
        ref={imgRef}
        src={resolvedSrc}
        alt={alt}
        width={resolvedWidth}
        height={resolvedHeight}
        loading={resolvedLoading}
        decoding={resolvedDecoding}
        fetchPriority={resolvedFetchPriority}
        onLoad={() => setLoaded(true)}
        onError={advanceFallback}
        style={blurStyle}
        className={pictureImgClassName}
        {...rest}
      />
    </picture>
  );
};
